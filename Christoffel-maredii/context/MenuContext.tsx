import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";

interface Dish {
  id: string;
  name: string;
  description: string;
  course: string;
  price: number;
}

interface Order {
  customer: any;
  items: Dish[];
  total: number;
  orderNumber?: string;
}

interface MenuContextType {
  menu: Dish[];
  orders: Order[];
  addDish: (dish: Omit<Dish, "id">) => void;
  removeDish: (id: string) => void;
  placeOrder: (order: Order) => string;
}

export const MenuContext = createContext<MenuContextType>({
  menu: [],
  orders: [],
  addDish: () => {},
  removeDish: () => {},
  placeOrder: () => "",
});

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [menu, setMenu] = useState<Dish[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("@christoffel_menu");
        if (raw) setMenu(JSON.parse(raw));
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@christoffel_menu", JSON.stringify(menu));
  }, [menu]);

  const addDish = (dish: Omit<Dish, "id">) => {
    setMenu((prev) => [{ ...dish, id: Date.now().toString() }, ...prev]);
  };

  const removeDish = (id: string) => {
    setMenu((prev) => prev.filter((d) => d.id !== id));
  };

  const placeOrder = (order: Order) => {
    const orderWithId = {
      ...order,
      orderNumber: "ORD-" + Date.now().toString(),
    };
    setOrders((prev) => [orderWithId, ...prev]);
    return orderWithId.orderNumber!;
  };

  return (
    <MenuContext.Provider value={{ menu, addDish, removeDish, orders, placeOrder }}>
      {children}
    </MenuContext.Provider>
  );
};
