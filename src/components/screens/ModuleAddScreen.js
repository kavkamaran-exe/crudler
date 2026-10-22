import { StyleSheet, Text } from "react-native";
import Screen from "../layout/Screen";
import Icons from "../UI/Icons.js";
import { Button, ButtonTray } from "../UI/Button.js";

const defaultModule = {
  ModuleID: Math.floor(100000 + Math.random() * 900000),
  ModuleCode: "CI63110",
  ModuleName: "Mobile Application Development",
  ModuleLevel: 6,
  ModuleLeaderId: 1,
  ModuleLeaderName: "Graeme Jones",
  ModuleImage:
    "https://assets.codepen.io/2510825/courseImageMobileApplicationDevelopment.jpg",
};

const ModuleAddScreen = ({ navigation, route }) => {
  // Initialisations
  const { onAdd } = route.params;

  // State

  // Handlers
  const handleAdd = () => {
    onAdd(defaultModule);
  };

  const handleCancel = navigation.goBack;

  // View
  return (
    <Screen>
      <Text>Add Modules</Text>
      <ButtonTray>
        <Button label="Add" icon={<Icons.Add />} onClick={handleAdd} />
        <Button label="Cancel" icon={<Icons.Add />} onClick={handleCancel} />
      </ButtonTray>
    </Screen>
  );
};

export default ModuleAddScreen;
