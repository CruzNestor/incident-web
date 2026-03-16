import { Button, Card, Form, Input, message } from "antd";
import type { LoginRequest } from "../Models/AuthModels";
import { useAuthStore } from "../Store/AuthStore";
import { Navigate, useNavigate } from "react-router-dom";

export const LoginView: React.FC = () => {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const login = useAuthStore((state) => state.login)
  const loading = useAuthStore((state) => state.loading)

  if (user) {
    return <Navigate to="/incidents" replace />
  }

  const onFinish = async (values: LoginRequest) => {
    try {
      await login(values)
      navigate("/incidents", { replace: true })
    } catch (error: any) {
      console.error(error)
      message.error(
        error?.response?.data?.message || "Error al iniciar sesión"
      )
    }
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
      <Card title="Iniciar sesión" style={{ width: 350 }}>
        <Form<LoginRequest> 
          layout="vertical" 
          onFinish={onFinish}
          initialValues={{
            username: "admin@email.com",
            password: "Admin123!"
          }}
        >
          <Form.Item
            label="Usuario"
            name="username"
            rules={[{ required: true, message: "Ingrese su usuario" }]}
          >
            <Input
              placeholder="Usuario"
            />
          </Form.Item>

          <Form.Item
            label="Contraseña"
            name="password"
            rules={[{ required: true, message: "Ingrese su contraseña" }]}
          >
            <Input.Password
              placeholder="Contraseña"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loading}
            >
              Iniciar sesión
            </Button>
          </Form.Item>

        </Form>
      </Card>
    </div>
  );
}