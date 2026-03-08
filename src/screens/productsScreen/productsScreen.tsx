import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import MensProducts from "./mensProducts";
import WomensProducts from "./womensProducts";

const Tab = createMaterialTopTabNavigator();

export default function ProductsScreen() {

  return (

    <Tab.Navigator>

      <Tab.Screen
        name="Produtos Masculinos"
        component={MensProducts}
      />

      <Tab.Screen
        name="Produtos Femininos"
        component={WomensProducts}
      />

    </Tab.Navigator>

  );

}