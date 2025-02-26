import { useState } from "react";
import { Stack, Grid } from "@mui/material";
import { TabMUIButton } from "@/src/styles/muiButtonStyles";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Input } from "../../UI/Input/Input";

// Первичный тип данных для инстансСеттинг
export interface InstanceSettings {
  id: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
  containerStatus: string;
}
type InstanceSettingsProps = {
  instance: InstanceSettings | null; // Получаем только один инстанс
  selectedInstance: string; // ID выбранного инстанса
};

// InstanceSettings компонент
const InstanceSettings: React.FC<InstanceSettingsProps> = ({
  instance,
  selectedInstance,
}) => {
  const [stateButton, setStateButton] = useState("Schedule");
  const [buttons] = useState(["Schedule", "Inputs", "Outputs"]);

  const inputKeys = [
    "Key_name1",
    "Key_name2",
    "Key_name3",
    "Key_name4",
    "Key_name5",
    "Key_name6",
  ];

  if (!instance) {
    return (
      <Stack
        direction="column"
        sx={{ justifyContent: "start", marginTop: "50px" }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
          Waiting for instance selection...
        </TypographyMontserrat500>
      </Stack>
    );
  }

  return (
    <Stack
      direction={"column"}
      sx={{
        justifyContent: "start",
        marginTop: "8px",
      }}
    >
      {/* Табы */}
      <Stack
        direction={"row"}
        sx={{
          paddingTop: "14px",
          paddingBottom: "4px",
          background: "rgba(16, 22, 28, 0.50)",
          gap: "4px",
          borderRadius: "6px 6px 0px 0px",
        }}
      >
        {buttons.map((button, index) => (
          <TabMUIButton
            sx={{ width: "200px", height: "34px" }}
            selected={stateButton === button}
            onClick={() => setStateButton(button)}
            key={index}
          >
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {button}
            </TypographyMontserrat500>
          </TabMUIButton>
        ))}
      </Stack>

      {/* Контент Таба */}
      <Stack
        direction={"column"}
        sx={{
          background: "rgba(16, 22, 28, 0.50)",
          padding: "14px",
          borderRadius: "0px 0px 6px 6px",
        }}
      >
        {stateButton === "Schedule" && (
          <Stack spacing={2}>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                ID:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.id}
              </TypographyMontserrat500>
            </Stack>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                Created By:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.createdByName}
              </TypographyMontserrat500>
            </Stack>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                Last Modified By:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.lastModifiedByName}
              </TypographyMontserrat500>
            </Stack>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                Status:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.containerStatus}
              </TypographyMontserrat500>
            </Stack>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                Created At:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.createdTimestamp}
              </TypographyMontserrat500>
            </Stack>
            <Stack direction="row" spacing={1}>
              <TypographyMontserrat500
                sx={{ fontSize: "14px", fontWeight: "bold" }}
              >
                Last Modified At:
              </TypographyMontserrat500>
              <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                {instance.lastModifiedTimestamp}
              </TypographyMontserrat500>
            </Stack>
          </Stack>
        )}

        {/* Inputs вкладка */}
        {stateButton === "Inputs" && (
          <Grid container spacing={4}>
            {inputKeys.map((key, index) => (
              <Grid item xs={6} key={index}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  marginLeft={"4vh"}
                >
                  <TypographyMontserrat500
                    sx={{
                      fontSize: "14px",
                      fontWeight: "bold",
                      width: "120px",
                      marginLeft: "20vh",
                    }}
                  >
                    {key}
                  </TypographyMontserrat500>
                  <Input label="" style={{ width: "20vh" }} />
                </Stack>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Outputs вкладка */}
        {stateButton === "Outputs" && (
          <Stack>
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              Outputs content
            </TypographyMontserrat500>
          </Stack>
        )}

        {/* Кнопка Save, расположенная внизу справа */}
        {stateButton === "Inputs" && (
          <Stack
            direction="row"
            sx={{
              margin: "20px",
              justifyContent: "flex-end", // Выравнивание кнопки справа
            }}
          >
            <BigLightBlueButton
              disableTouchRipple={true}
              onClick={() => {
                console.log("save");
              }}
            >
              Save
            </BigLightBlueButton>
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};

export default InstanceSettings;
