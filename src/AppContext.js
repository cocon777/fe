import React from "react";

// React Context chia sẻ topBarText và advancedFeatures giữa các component
const AppContext = React.createContext({
  topBarText: "",
  setTopBarText: () => {},
  advancedFeatures: false,
  setAdvancedFeatures: () => {},
});

export default AppContext;
