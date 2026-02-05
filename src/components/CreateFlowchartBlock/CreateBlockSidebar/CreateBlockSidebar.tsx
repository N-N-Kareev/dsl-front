"use client";

import React, { useRef, useEffect, useState } from "react";
import { useDrag } from "react-dnd";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { useDispatch, useSelector } from "react-redux";
import { RooteState } from "@/src/store/store";
import {
  AnyGrapeComponent,
  setGrapeComponents,
  UIComponent,
} from "@/src/store/slices/grapeComponents.clice";
import { components } from "@/app/(create-script-wizard)/data/elements";
import { typeMap } from "../../ScriptWizard/config/componentTypes";
import { Avatar, ListItemText, Paper, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { Button } from "../../UI/Button/Button";
import { GridIcon, ListIcon } from "@/assets/icons";

const getIcon = (iconText: string) => {
  if (!iconText) return null;

  return (
    <span
      className="inline-flex items-center justify-center"
      dangerouslySetInnerHTML={{ __html: iconText }}
    />
  );
};

export const ComponentsSidebar = () => {
  const dispatch = useDispatch();
  const gjsComponents = useSelector(
    (state: RooteState) => state.grapeComponents.components,
  );
  const componentsArr = gjsComponents.map((component) => {
    // Type assertion для доступа к script
    const compAny = component as any;

    // Проверяем есть ли script
    if ("script" in compAny) {
      const { script, ...cleanComponent } = compAny;
      return cleanComponent as AnyGrapeComponent;
    }

    return component;
  });
  const [mode, setMode] = useState<"compact" | "full">("full");

  useEffect(() => {
    dispatch(setGrapeComponents(components));
  }, [components, dispatch]);

  const filteredComponents = componentsArr.filter((comp) =>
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
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        bgcolor: "#262b34",
        color: "white",
        p: 2,
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      <Box sx={{ flexShrink: 0, p: 2 }}>
        <TypographyMontserrat400
          textAlign="center"
          marginTop="10px"
          marginBottom="20px"
          style={{ fontWeight: 600, fontSize: "15px", color: "white" }}
        >
          Elements
        </TypographyMontserrat400>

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
      </Box>
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          width: "250px",
          overflowY: "auto",

          ...(isGrid
            ? {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, 56px)",
                gap: 1,
                alignContent: "start",
              }
            : {
                display: "flex",
                flexDirection: "column",
              }),
        }}
      >
        {filteredComponents.map((comp) => (
          <Box
            key={comp.id || comp.type}
            sx={{
              mb: isGrid ? 0 : 1,
              width: isGrid ? 56 : "100%",
              alignSelf: "flex-start",
            }}
          >
            <DraggableItem key={comp.id} item={comp} compact={isGrid} />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

const DraggableItem = ({ item, compact }: { item: any; compact: boolean }) => {
  const ref = useRef<HTMLLIElement>(null);

  const [, drag] = useDrag(() => ({
    type: "ELEMENT",
    item,
  }));

  useEffect(() => {
    if (ref.current) {
      drag(ref.current);
    }
  }, [drag]);

  return (
    <Box
      ref={ref}
      sx={{
        bgcolor: "#191e26",
        borderRadius: 2,
        cursor: "grab",
        display: "flex",
        alignItems: "center",
        justifyContent: compact ? "center" : "flex-start",
        px: compact ? 0 : 1,
        height: 40,
      }}
    >
      <Box
        sx={{
          width: 40,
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
          {getIcon((item as UIComponent).icon)}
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
          sx={{ ml: 1.5 }}
        />
      )}
    </Box>
  );
};
