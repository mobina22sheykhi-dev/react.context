import { useState } from "react";
import {Link} from "react-router-dom"
import { Drawer } from "@mui/material";
import { IconButton } from "@mui/material";
import { MenuIcon, Scale } from "lucide-react";
import Wallet from "./Pages/Wallets";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

export const Sidebar=()=>{
    const [open,Setopen]=useState(false)
    return(
        <>
        <IconButton onClick={()=>Setopen(true)}>
            <MenuIcon/>
        </IconButton>
        <span>منو</span>
        <Drawer anchor="left" open={open} onClose={()=>Setopen(false)}>
  <List sx={{width:220,backgroundColor:"#ecead8cc",border:"3px dotted #90caf9",
    borderRadius:"10px",margin:"20px",height:"70px",  "&:hover":{backgroundColor:"#e5d5d5d6",
        
    }
  }}>
<ListItemButton component={Link} to="/history">
    <ListItemText primary="تاریخچه تراکنش ها"sx={{textAlign:"center",
    }}/>
  
</ListItemButton>

<ListItemButton component={Link} to="/reminder">
      <ListItemText primary="یادآوری ها" sx={{textAlign:"center",mt:6, 
      
      }}/>

</ListItemButton>
<ListItemButton component={Link} to="/wallets">
<ListItemText primary="حساب ها" sx={{textAlign:"center",width:20}}/>
</ListItemButton>

  </List>

        </Drawer>
        </>
    )
}
