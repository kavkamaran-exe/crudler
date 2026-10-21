import { useState } from "react";
import { StyleSheet } from "react-native";
import Screen from "../layout/Screen";
import initialModules from "../../data/modules.js";
import ModuleList from "../entity/modules/ModuleList";
import RenderCount from "../UI/RenderCount.js";

const ModuleListScreen = () => {
  // Initialisations

  // State
  const [modules, setModules] = useState(initialModules);

  // Handlers
  const handleDelete = (module) =>
    setModules(modules.filter((item) => item.ModuleID !== module.ModuleID));

  // (modules = modules.filter((item) => item.ModuleID !== module.ModuleID));

  // View
  return (
    <Screen>
      <RenderCount />
      <ModuleList modules={modules} onSelect={handleDelete} />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default ModuleListScreen;
