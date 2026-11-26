import products from '../Data/Products'
import { Card } from 'antd';

const { Meta } = Card;

const Cards = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, padding: 20 }}>
    {products.map((product) => (
      <Card
        key={product.id}
        hoverable
        variant="borderless"
        style={{ width: 260 }}
        cover={
          <img
            draggable={false}
            alt={product.name}
            src={product.image}
          />
        }
      >
        <Meta
          title={product.name}
          description={
            <>
              <div>{product.description}</div>
              <strong>{product.price}</strong>
            </>
          }
        />
      </Card>
    ))}
  </div>
);

export default Cards;
