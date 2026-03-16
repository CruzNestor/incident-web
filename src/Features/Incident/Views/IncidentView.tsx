import { Button, Form, Input, message, Modal, Select, Table, Tag, Timeline, Tooltip } from "antd"
import { useEffect, useState } from "react"
import type { IncidentRequest, IncidentResponse, IncidentEvents, FilterIncidentRequest } from "../Models/IncidentModels";
import { IncidentRepository } from "../Repositories/IncidentRepository";
import { CameraOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined, EditOutlined, HistoryOutlined, PlusOutlined, WarningOutlined } from "@ant-design/icons";
import type { PagedResponse } from "../../../Shared/Models/PagedModels";

const filterDefault: FilterIncidentRequest = {
  page: 1,
  pageSize: 10,
  severity: undefined,
  status: undefined,
  serviceId: "",
  sort: "DESC"
}

const pagedResponseEmpty: PagedResponse<IncidentResponse> = {
  page: 0,
  pageSize: 0,
  totalPages: 0,
  totalItems: 0,
  items: []
}

export const IncidentView: React.FC = () => {
  const repository = IncidentRepository();
  const [data, setData] = useState<PagedResponse<IncidentResponse>>(pagedResponseEmpty);
  const [filter, setFilter] = useState<FilterIncidentRequest>(filterDefault);
  const [events, setEvents] = useState<IncidentEvents[]>([]);
  const [modalCreateOpen, setModalCreateOpen] = useState(false);
  const [modalUpdateOpen, setModalUpdateOpen] = useState(false);
  const [modalEventsOpen, setModalEventsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [createForm] = Form.useForm();
  const [updateForm] = Form.useForm();
  const [filterForm] = Form.useForm();

  useEffect(() => {
    fecthIncidents();
  }, [filter]);

  const fecthIncidents = async () => {
    setLoading(true)
    try {
      var incidents = await repository.getAll(filter);
      setData(incidents);
      setLoading(false);
    } catch (error: any) {
      console.error(error);
      message.error(
        error?.response?.data?.message || "Error al consultar incidencias"
      );
      setLoading(false);
    }
  }

  const handlePageChange = (page: number, pageSize?: number) => {
    setFilter((prev) => ({
      ...prev,
      page,
      pageSize: pageSize ?? prev.pageSize
    }));
  }

  const handleFilterChange = async () => {
    const values = await filterForm.validateFields();
    setFilter((prev) => ({
      ...prev,
      severity: values.severity,
      status: values.status,
      serviceId: values.serviceId,
      sort: values.sort,
      page: 1
    }));
  }

  const handleCreateIncident = async () => {
    const values = await createForm.validateFields();

    try {
      setCreating(true);
      await repository.create(values);
      message.success("Incidencia creada correctamente");

      await fecthIncidents();
      setModalCreateOpen(false);
      createForm.resetFields();
    } catch (error: any) {
      console.error(error);
      message.error(
        error?.response?.data?.message || "Error al crear la incidencia"
      );
    } finally {
      setCreating(false);
    }
  }

  const handleModalUpdateOpen = async (id: string, status: string) => {
    try {
      updateForm.setFieldsValue({ id, status });
      setModalUpdateOpen(true);
    } catch (error: any) {
      console.error(error)
      message.error(
        error?.response?.data?.message || "Error al consultar la incidencia"
      )
      setLoading(false);
    }
  }

  const handleGetIncidentById = async (id: string) => {
    try {
      const response = await repository.getById(id);
      if (response.events) setEvents(response.events);
      setModalEventsOpen(true);
    } catch (error: any) {
      console.error(error)
      message.error(
        error?.response?.data?.message || "Error al consultar la incidencia"
      )
      setLoading(false);
    }
  }

  const handleUpdateStatus = async () => {
    const values = await updateForm.validateFields();
    try {
      setUpdating(true);
      await repository.updateStatus(values.id, values.status);
      message.success("Estado actualizado");
      await fecthIncidents();
      setModalUpdateOpen(false);
      updateForm.resetFields();
    } catch (error: any) {
      console.error(error);
      message.error(
        error?.response?.data?.message || "Error al actualizar el estado"
      )
    } finally {
      setUpdating(false);
    }
  }

  const columns = [
    {
      title: "Título",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Descripción",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Severidad",
      dataIndex: "severity",
      key: "priority",
      render: (severity: IncidentResponse["severity"]) => {
        const color =
          severity === "HIGH"
            ? "volcano"
            : severity === "MEDIUM"
              ? "gold"
              : "green"
        return <Tag color={color}>{severity}</Tag>
      },
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: IncidentResponse["status"]) => {
        const color =
          status === "OPEN"
            ? "red"
            : status === "IN_PROGRESS"
              ? "blue"
              : "green"
        return <Tag color={color}>{status}</Tag>
      },
    },
    {
      title: "Servicio",
      dataIndex: "serviceId",
      key: "serviceId",
    },
    {
      title: "Fecha Creación",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt: IncidentResponse["createdAt"]) => {
        const localDate = new Date(createdAt).toLocaleString();
        return <span>{localDate}</span>
      },
    },
    {
      title: "",
      dataIndex: "id",
      key: "id",
      render: (_: any, record: IncidentResponse) => {
        return <>
          <Tooltip title="Eventos">
            <Button
              icon={<HistoryOutlined />}
              onClick={() => handleGetIncidentById(record.id)}
              style={{ marginRight: "4px" }}
            />
          </Tooltip>
          <Tooltip title="Actualizar estado">
            <Button
              icon={<EditOutlined />}
              onClick={() => handleModalUpdateOpen(record.id, record.status)}
            />
          </Tooltip>
        </>
      },
    },
  ]

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalCreateOpen(true)}
        >
          Crear incidencia
        </Button>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: "20px"}}>
        <Form
          layout="inline"
          initialValues={filterDefault}
          form={filterForm}
        >
          <Form.Item
            label="Severidad"
            name="severity"
          >
            <Select
              allowClear
              style={{minWidth: "90px"}}
              options={[
                { value: "LOW", label: "Baja" },
                { value: "MEDIUM", label: "Media" },
                { value: "HIGH", label: "Alta" },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Estado"
            name="status"
          >
            <Select
              allowClear
              style={{minWidth: "120px"}}
              options={[
                { value: "OPEN", label: "Abierto" },
                { value: "IN_PROGRESS", label: "En progreso" },
                { value: "RESOLVED", label: "Resuelto" },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Servicio"
            name="serviceId"
          >
            <Input
              placeholder="Nombre del servicio"
            />
          </Form.Item>

          <Form.Item
            label="Fecha"
            name="sort"
          >
            <Select
              style={{minWidth: "125px"}}
              options={[
                { value: "DESC", label: "Descendente" },
                { value: "ASC", label: "Ascendente" },
              ]}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
              onClick={handleFilterChange}
            >
              Filtrar
            </Button>
          </Form.Item>
        </Form>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data.items}
        loading={loading}
        pagination={{
          current: filter.page,       // página actual
          pageSize: filter.pageSize,  // elementos por página
          total: data.totalItems,            // total de items para calcular totalPages
          showSizeChanger: true,              // permite cambiar pageSize
          pageSizeOptions: ["5", "10", "20"], 
          onChange: (page, pageSize) => {
            handlePageChange(page, pageSize)
          },
        }}
      />

      {/* Modal Create */}
      <Modal
        title="Crear Incidencia"
        centered
        okText="Crear"
        cancelText="Cancelar"
        open={modalCreateOpen}
        confirmLoading={creating}
        mask={{ blur: true }}
        onOk={handleCreateIncident}
        onCancel={() => setModalCreateOpen(false)}
      >
        <Form<IncidentRequest> layout="vertical" form={createForm}>
          <Form.Item
            label="Título"
            name="title"
            rules={[{ required: true, message: "Ingrese un título" }]}
          >
            <Input
              placeholder="Título de la incidencia"
            />
          </Form.Item>

          <Form.Item
            label="Descripción"
            name="description"
            rules={[{ required: true, message: "Ingrese la descripción" }]}
          >
            <Input.TextArea rows={4} placeholder="Descripción del problema" />
          </Form.Item>

          <Form.Item
            label="Severidad"
            name="severity"
            rules={[{ required: true, message: "Seleccione la severidad" }]}
          >
            <Select
              options={[
                { value: "LOW", label: "Baja" },
                { value: "MEDIUM", label: "Media" },
                { value: "HIGH", label: "Alta" },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Servicio"
            name="serviceId"
            rules={[{ required: true, message: "Ingrese el nombre del servicio" }]}
          >
            <Input
              placeholder="Nombre del servicio"
            />
          </Form.Item>

        </Form>
      </Modal>

      {/* Modal Update */}
      <Modal
        title="Actualizar Estado"
        centered
        okText="Guardar cambios"
        cancelText="Cancelar"
        open={modalUpdateOpen}
        confirmLoading={updating}
        mask={{ blur: true }}
        onOk={handleUpdateStatus}
        onCancel={() => setModalUpdateOpen(false)}
      >
        <Form<IncidentResponse> layout="vertical" form={updateForm}>
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item
            label="Estado"
            name="status"
            rules={[{ required: true, message: "Seleccione el estado" }]}
          >
            <Select
              options={[
                { value: "OPEN", label: "Abierto" },
                { value: "IN_PROGRESS", label: "En progreso" },
                { value: "RESOLVED", label: "Resuelto" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal Events */}
      <Modal
        title="Historial de Eventos"
        centered
        cancelText="Cancelar"
        open={modalEventsOpen}
        mask={{ blur: true }}
        okText="Cerrar"
        onOk={() => setModalEventsOpen(false)}
        onCancel={() => setModalEventsOpen(false)}
        cancelButtonProps={{ hidden: true }}
      >
        {
          <div style={{ marginTop: "20px", maxHeight: "50vh", overflowY: "auto" }}>
            {
              <Timeline
                mode="start"
                items={events.map((value: IncidentEvents) => {
                  const localDate = new Date(value.occurredAt).toLocaleString();
                  return {
                    title: `${value.type} ${localDate}`,
                    icon: value.payload.Error
                      ? <CloseCircleOutlined style={{ fontSize: '18px' }} />
                      : value.payload.OwnerEmail
                        ? <CameraOutlined style={{ fontSize: '18px' }} />
                        : value.payload.Status == "OPEN"
                          ? <WarningOutlined style={{ fontSize: '18px' }} />
                          : value.payload.Status == "IN_PROGRESS"
                            ? <ClockCircleOutlined style={{ fontSize: '18px' }} />
                            : <CheckCircleOutlined style={{ fontSize: '18px' }} />,
                    color: value.payload.Error
                      ? "red"
                      : value.payload.Status == "OPEN"
                        ? "red"
                        : value.payload.Status == "IN_PROGRESS"
                          ? "blue"
                          : "green",
                    content: <>
                      {value.payload.Error
                        ? <label><b>Error: </b>{value.payload.Error}</label>
                        : value.payload.OwnerEmail
                          ? <>
                            <label><b>OwnerEmail: </b>{value.payload.OwnerEmail}</label><br />
                            <label><b>Tier: </b>{value.payload.Tier}</label>
                          </>
                          : <>
                            <label><b>Severidad: </b>{value.payload.Severity}</label><br />
                            <label><b>Estado: </b>{value.payload.Status}</label>
                          </>
                      }
                    </>,
                  }
                })}
              />
            }
          </div>
        }
      </Modal>
    </>
  )
}