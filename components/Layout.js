import { Layout } from 'antd';
import Head from 'next/head';

const { Header, Content, Footer } = Layout;

export default function AppLayout({ children }) {
  return (
    <>
      <Head>
        <title>Ant Themed Store</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ color: '#fff', fontSize: '1.2rem' }}>
          🛍️ Ant Themed Store
        </Header>
        <Content style={{ padding: '2rem' }}>{children}</Content>
        <Footer style={{ textAlign: 'center' }}>
          © {new Date().getFullYear()} Ant Themed Store by Sunaryo
        </Footer>
      </Layout>
    </>
  );
}
