import { Card } from 'antd';

export default function ProductCard({ product }) {
  return (
    <Card
      hoverable
      cover={<img alt={product.title} src={product.thumbnail} />}
    >
      <Card.Meta
        title={product.title}
        description={`$${product.price}`}
      />
    </Card>
  );
}
