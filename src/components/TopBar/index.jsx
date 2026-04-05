// import React from "react";
// import { AppBar, Toolbar, Typography } from "@mui/material";

// import "./styles.css";

// /**
//  * Define TopBar, a React component of Project 4.
//  */
// function TopBar () {
//     return (
//       <AppBar className="topbar-appBar" position="absolute">
//         <Toolbar>
//           <Typography variant="h5" color="inherit">
//             This is the TopBar component
//           </Typography>
//         </Toolbar>
//       </AppBar>
//     );
// }

// export default TopBar;
import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Checkbox,
  FormControlLabel,
  Box,
} from "@mui/material";

import AppContext from "../../AppContext";
import "./styles.css";

/**
 * TopBar component : 
 * - side bên trái : tên app
 * - side bên phải : context text về những gì đang hiển thị
 * - side bên phải : có check box bật tắt "Enable Advanced Features"
 */
function TopBar() {
  const { topBarText, advancedFeatures, setAdvancedFeatures } =
    useContext(AppContext);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* side bên trái : tên app */}
        <Typography variant="h5" color="inherit" fontWeight="bold">
          React PhotoShare App
        </Typography>

        {/* side bên phải : context + check box advanced features*/}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {topBarText && (
            <Typography variant="h6" color="inherit">
              {topBarText}
            </Typography>
          )}
          <FormControlLabel
            control={
              <Checkbox
                checked={advancedFeatures}
                onChange={(e) => setAdvancedFeatures(e.target.checked)}
                sx={{ color: "white", "&.Mui-checked": { color: "white" } }}
              />
            }
            label={
              <Typography variant="body2" color="inherit">
                Enable Advanced Features
              </Typography>
            }
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
