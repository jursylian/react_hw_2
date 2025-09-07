import React from "react";
import "./App.css";
import Greeting from "./components/Greeting";
import ShoppingList from "./components/ShoppingList";
import OrderStatus from "./components/OrderStatus";

function App() {
  const name = "Julia";

  const shoppingItems = ["Молоко", "Хлеб", "Яблоки"];
  const emptyList = [];

  const orders = [
    { orderId: 101, status: "в пути" },
    { orderId: 102, status: "доставлен" },
  ];

  return (
    <div className="App">
      <h1>Домашка 2</h1>

      <Greeting name={name} />

      <h2>Список покупок</h2>
      <ShoppingList items={shoppingItems} />

      <h2>Пустой список</h2>
      <ShoppingList items={emptyList} />

      <h2>Статус заказов</h2>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </div>
  );
}

export default App;
