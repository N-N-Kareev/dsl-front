import React, { useRef, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import { useDrag } from "react-dnd";
import { useDispatch, useSelector } from "react-redux";
import { RooteState } from "@/src/store/store";
import { setGrapeComponents } from "@/src/store/slices/grapeComponents.clice";
import { components } from "@/app/(create-script-wizard)/data/elements";
import classNames from "classnames";
import { GridIcon, ListIcon } from "@/assets/icons";
import { Button } from "../UI/Button/Button";
import { typeMap } from "../ScriptWizard/config/componentTypes";

const getIconElement = (iconText?: string) => {
  if (!iconText) return null;
  return <span dangerouslySetInnerHTML={{ __html: iconText }} />;
};

export const WidgetComponentsSidebar = () => {
  const dispatch = useDispatch();
  const componentsArr = useSelector(
    (state: RooteState) => state.grapeComponents.components,
  );

  const [mode, setMode] = useState<"compact" | "full">("full");

  useEffect(() => {
    dispatch(setGrapeComponents(components));
  }, [dispatch]);

  const filteredComponents = (componentsArr || []).filter((comp) =>
    Object.keys(typeMap).includes(comp.type),
  );

  const isGrid = mode === "compact";
  const isList = mode === "full";

  const onOrderChange = (newMode: "grid" | "list") => {
    setMode(newMode === "grid" ? "compact" : "full");
  };

  return (
    <Paper
      square
      elevation={0}
      sx={{
        height: "100%",
        bgcolor: "#262b34",
        color: "white",
        p: 2,
        minHeight: 0,
        overflowY: "auto",
        pb: 10,
      }}
    >
      <Typography
        variant="subtitle1"
        align="center"
        sx={{ mb: 2, mt: 1, fontWeight: 600 }}
      >
        Elements
      </Typography>

      {/* Mode Switcher */}
      <Box className="items-center flex gap-2 justify-end" sx={{ mb: 4 }}>
        <Button
          onClick={() => onOrderChange("grid")}
          fitContent
          size="sm"
          icon={GridIcon}
          color={isGrid ? "primary" : "dark"}
        />
        <Button
          onClick={() => onOrderChange("list")}
          fitContent
          size="sm"
          icon={ListIcon}
          color={isList ? "primary" : "dark"}
        />
      </Box>

      {/* Компоненты */}
      <List
        disablePadding
        sx={{
          m: 0,
          display: "flex",
          flexDirection: isGrid ? "row" : "column",
          flexWrap: isGrid ? "wrap" : "nowrap",
          gap: isGrid ? 1 : 0,
        }}
      >
        {filteredComponents.map((comp) => (
          <Box
            key={comp.id || comp.type}
            sx={{
              mb: isGrid ? 0 : 1,
              width: isGrid ? 56 : "100%",
              flexShrink: 0,
            }}
          >
            <DraggableItem item={comp} compact={isGrid} />
          </Box>
        ))}
      </List>
    </Paper>
  );
};

const DraggableItem = ({ item, compact }: { item: any; compact: boolean }) => {
  const ref = useRef<HTMLLIElement>(null);

  const [, drag] = useDrag(
    () => ({
      type: "ELEMENT",
      item,
    }),
    [item],
  );

  useEffect(() => {
    if (ref.current) drag(ref.current);
  }, [drag]);

  return (
    <ListItem
      ref={ref}
      sx={{
        bgcolor: "#191e26",
        borderRadius: 2,
        cursor: "grab",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        textAlign: "left",
        paddingLeft: !compact ? "5px" : "0",
        "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
        width: "100%",
      }}
      disableGutters
    >
      <Box
        sx={{
          width: 40, // квадратный контейнер
          height: 40,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <Avatar
          sx={{
            width: 28,
            height: 28,
            bgcolor: "transparent",
            border: "none",
          }}
        >
          {getIconElement(item.icon)}
        </Avatar>
      </Box>

      {!compact && (
        <ListItemText
          primary={
            <Typography
              variant="body2"
              sx={{ color: "white", fontSize: 13, lineHeight: "1.2" }}
            >
              {item.type}
            </Typography>
          }
          sx={{ ml: 1.5 }} // отступ 12px от квадрата
        />
      )}
    </ListItem>
  );
};
