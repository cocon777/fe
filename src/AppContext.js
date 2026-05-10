import React from "react";

// React Context chia sẻ topBarText và advancedFeatures giữa các component
const AppContext = React.createContext({
  topBarText: "",
  setTopBarText: () => {},
  advancedFeatures: false,
  setAdvancedFeatures: () => {},
  loggedInUser: null, // ← FINAL
  setLoggedInUser: () => {}, // ← FINAL
});

export default AppContext;
