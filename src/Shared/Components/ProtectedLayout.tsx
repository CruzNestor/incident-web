import { useState, type FC, type ReactNode } from "react"
import { Layout, Typography, Avatar, Dropdown, Menu, Button } from "antd"
import { useAuthStore } from "../../Features/Auth/Store/AuthStore";
import { useNavigate } from "react-router-dom";
import { AlertOutlined, DashboardOutlined, LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from "@ant-design/icons";
import Sider from "antd/es/layout/Sider";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

interface ProtectedLayoutProps {
  children: ReactNode
}

const userMenuItems = [
  {
    key: "logout",
    label: "Cerrar sesión",
    icon: <LogoutOutlined />
  }
]

const sidebarItems = [
  {
    key: "incidents",
    icon: <DashboardOutlined />,
    label: "Incidencias"
  },
  {
    key: "services",
    icon: <AlertOutlined />,
    label: "Servicios"
  }
]

const ProtectedLayout: FC<ProtectedLayoutProps> = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const [selectedMenu, setSelectedMenu] = useState("incidents");
  const [collapsed, setCollapsed] = useState(false);

  const selectedLabel = sidebarItems.find(item => item.key === selectedMenu)?.label || ""

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  }

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === "logout") {
      handleLogout();
    }
  }

  const handleSidebarClick = ({ key }: { key: string }) => {
    setSelectedMenu(key)
    if (key == "incidents") {
      navigate("/incidents", { replace: true });
    }

    if (key == "services") {
      navigate("/services", { replace: true });
    }
  }

  return (
    <>
      <Layout style={{ minHeight: "100vh" }}>

        {/* SIDEBAR */}
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          breakpoint="lg"
          collapsedWidth="80"
        >
          <div style={{
            display: "flex",
            height: 32,
            margin: 16,
            color: "white",
            fontWeight: "bold",
            alignItems: "center"
          }}>
            <label style={{ display: collapsed ? "none" : "flex"  }}>Incidents App</label>
          </div>

          <Menu
            theme="dark"
            mode="inline"
            items={sidebarItems}
            defaultSelectedKeys={["incidents"]}
            onClick={handleSidebarClick}
          />
        </Sider>

        {/* CONTENIDO PRINCIPAL */}
        <Layout>

          {/* HEADER */}
          <Header
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "white",
              padding: 0,
            }}
          >
            <div 
              style={{
                display: "flex",
                alignItems: "center"
              }}
            >
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  fontSize: '16px',
                  width: 64,
                  height: 64,
                }}
              />
              <Title level={4} style={{ margin: 0, paddingBottom: "5px" }}>
                {selectedLabel}
              </Title>
            </div>
            <div 
              style={{ marginRight: "48px"}}
            >
              {/* Usuario */}
              <Dropdown
                menu={{
                  items: userMenuItems,
                  onClick: handleMenuClick
                }}
                trigger={["click"]}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer"
                  }}
                >
                  <Avatar size="small" icon={<UserOutlined />} />
                  <Text style={{ margin: 0 }}>{user?.userName}</Text>
                </div>
              </Dropdown>
            </div>

          </Header>

          {/* CONTENT */}
          <Content style={{ padding: '20px 48px 0 48px' }}>
            {children}
          </Content>

          {/* FOOTER */}
          <Footer style={{ textAlign: 'center' }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
          </Footer>

        </Layout>

      </Layout>
    </>
  )
}

export default ProtectedLayout