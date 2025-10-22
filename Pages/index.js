import { useEffect, useState } from 'react';
import { Row, Col, Typography, Spin } from 'antd';
import AppLayout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../utils/fetchProducts';

const { Title } = Typography;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return (
    <AppLayout>
      <Title level={2}>Featured Products</Title>
      {loading ? (
        <Spin size="large" />
      ) : (
        <Row gutter={[16, 16]}>
          {products.map(product => (
            <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}
    </AppLayout>
  );
}
