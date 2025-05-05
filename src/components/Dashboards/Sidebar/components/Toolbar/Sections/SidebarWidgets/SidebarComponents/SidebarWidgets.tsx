import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
import { DetailedDropdown } from "@/src/components/Dashboards/Header/components/DetailedDropdown/DetailedDropdown";
import { Button } from "@/src/components/UI/Button/Button";
import { Input } from "@/src/components/UI/Input/Input";
import { IStorage } from "@/src/models/IStorage";
import { IconButton } from "@mui/material";
import React, { useState } from "react";
import { Textarea } from "@/src/components/UI/Textarea/Textarea";
import { Stack } from "@mui/system";
import { Button as ButtonUI } from "@mui/material";

import { Select } from "../UIComponents/Select";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { ScriptList } from "./ScriptList";
import { DropDownSelect } from "../UIComponents/DropDownSelect";

interface SidebarProps {
  itemId: string | null;
  onClose: () => void;
  isOpen: boolean;
}

const mockStorages: IStorage[] = [
  {
    id: "1",
    type: "SQL",
    name: "Main Database",
    databaseId: "db_001",
    lastModifiedTimestamp: "2025-03-15T12:30:00Z",
    lastModifiedById: "user_123",
    createdTimestamp: "2025-01-10T09:15:00Z",
    createdById: "user_001",
    lastModifiedByName: "Alice Johnson",
    logoUrl: "https://example.com/logo1.png",
    createdByName: "Bob Smith",
    groupId: "group_01",
    groupName: "Finance Team",
  },
  {
    id: "2",
    type: "NoSQL",
    name: "User Profiles",
    databaseId: "db_002",
    lastModifiedTimestamp: "2025-03-14T16:45:00Z",
    lastModifiedById: "user_456",
    createdTimestamp: "2025-02-05T11:00:00Z",
    createdById: "user_002",
    lastModifiedByName: "Charlie Davis",
    logoUrl: "https://example.com/logo2.png",
    createdByName: "Emma Watson",
  },
  {
    id: "3",
    type: "GraphDB",
    name: "Social Network Data",
    databaseId: "db_003",
    lastModifiedTimestamp: "2025-03-12T08:20:00Z",
    lastModifiedById: "user_789",
    createdTimestamp: "2025-01-20T14:30:00Z",
    createdById: "user_003",
    lastModifiedByName: "David Brown",
    logoUrl: "https://example.com/logo3.png",
    createdByName: "Sophia Miller",
    groupId: "group_02",
    groupName: "Social Team",
  },
  {
    id: "4",
    type: "Time-Series",
    name: "IoT Sensor Data",
    databaseId: "db_004",
    lastModifiedTimestamp: "2025-03-10T10:10:00Z",
    lastModifiedById: "user_321",
    createdTimestamp: "2025-01-15T13:50:00Z",
    createdById: "user_004",
    lastModifiedByName: "Olivia Wilson",
    logoUrl: "https://example.com/logo4.png",
    createdByName: "Liam Martinez",
  },
];

const getMockDataById = (id: string | null) => {
  return mockStorages.find((item) => item.id === id) || null;
};

export const DataWidgets: React.FC<SidebarProps> = ({
  itemId,
  onClose,
  isOpen,
}) => {
  const [isElementOpen, setElementOpen] = useState(false);
  const itemData = getMockDataById(itemId);

  const selectOptions = mockStorages.map((storage) => ({
    value: storage.id,
    label: storage.name,
  }));

  return (
    <Stack
      className=""
      style={{
        backgroundColor: "#10161C",
      }}
    >
      <Stack className="flex-row justify-between items-center">
        <IconButton
          sx={{
            background: isOpen ? "" : "#090e17",
            width: "35px",
            height: "35px",
            padding: "5px",
            "&:hover": {
              background: isOpen ? "" : "#18191c",
            },
          }}
          onClick={onClose}
          disableTouchRipple={true}
        >
          <MenuOpenIcon barOpen={isOpen} />
        </IconButton>

        <Stack className="flex justify-center items-center w-full">
          <h2 className="text-white text-lg">Widgets</h2>
        </Stack>
      </Stack>

      <Stack className="mt-5 text-white">
        <Select options={selectOptions} placeholder="Components" />
      </Stack>

      <Stack className="mt-4 flex-row  gap-2">
        <Select
          options={selectOptions}
          placeholder="#Components"
          sx={{
            height: 40,
            width: 180,
            backgroundColor: "#3D3AB8",
            color: "#ffffff",
            borderRadius: "4px",
          }}
        />
        <DropDownSelect />
      </Stack>

      {/* Input c Label */}
      <Stack className="mt-4">
        <TypographyMontserrat400>Name</TypographyMontserrat400>
        <Input placeholder="Enter Name" className="w-full p-2 rounded" />
      </Stack>
      <Stack className="mt-4">
        <Stack className="flex-row mt-4">
          <TypographyMontserrat400>Data</TypographyMontserrat400>
          <ButtonUI
            sx={{
              minWidth: 20,
              minHeight: 20,
              width: 25,
              height: 25,
              borderRadius: "20%",
              backgroundColor: "#3D3AB8",
              "&:hover": { backgroundColor: "#2A298F" },
              padding: 0,
              marginLeft: 2,
              marginBottom: 1,
            }}
            onClick={() => setElementOpen(true)}
          />
        </Stack>

        <Textarea placeholder="Enter Data" />
      </Stack>
      <Stack className="mt-4">
        <TypographyMontserrat400>Selector</TypographyMontserrat400>
        <Input placeholder="Enter Selector" className="w-full p-2 rounded" />
      </Stack>
      <Stack className="mt-4 flex justify-end">
        <Button
          style={{ justifyItems: "end", width: "7vh" }}
          // disabled={isLoadingCreate}
          onClick={() => {
            console.log("save widget");
          }}
        >
          Save
        </Button>
      </Stack>
      {isElementOpen && <ScriptList onClose={() => setElementOpen(false)} />}
    </Stack>
  );
};
