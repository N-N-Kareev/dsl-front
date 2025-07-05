"use client";

import { CalendarIcon, ShevronDownIcon } from "@/assets/icons";
import { Button } from "@/src/components/UI/Button/Button";
import { Input } from "@/src/components/UI/Input/Input";
import { Textarea } from "@/src/components/UI/Textarea/Textarea";
import classNames from "classnames";
import { Formik } from "formik";
import React, { useState } from "react";
import LinkIcon from "@mui/icons-material/Link";

const ComponentsForm = ({
  onSaveSetting,
  name,
  handleChangeName,
  data,
  handleChangeData,
  selector,
  handleChangeSelector,
  setIsScriptListOpen,
}: {
  onSaveSetting: () => void;
  name: string;
  handleChangeName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  data: string;
  handleChangeData: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  selector: string;
  handleChangeSelector: (event: React.ChangeEvent<HTMLInputElement>) => void;
  setIsScriptListOpen: (props: boolean) => void;
}) => {
  const [isDataOpen, setIsDataOpen] = useState<boolean>(true);
  const onDataToggle = () => setIsDataOpen((prev) => !prev);

  return (
    <Formik initialValues={{}} onSubmit={onSaveSetting}>
      {({ handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <div
            className="flex flex-col gap-3 mb-6"
            style={{
              width: "320px",
            }}
          >
            <Input
              label="Name"
              placeholder="Enter name"
              value={name}
              onChange={(e) => handleChangeName(e)}
            />
            <div>
              <div className="flex justify-between items-center gap-2 mb-1">
                <div className="flex items-center" style={{ gap: "13px" }}>
                  <div>Data</div>
                  <div
                    className="cursor-pointer"
                    style={{
                      borderRadius: "6px",
                      background: "#3D3AB8",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: "5px",
                    }}
                    onClick={() => {
                      setIsScriptListOpen(true);
                    }}
                  >
                    <LinkIcon width={19} height={18} />
                  </div>
                </div>
                <div className="cursor-pointer">
                  <div
                    onClick={onDataToggle}
                    className={classNames({ "-rotate-90": !isDataOpen })}
                  >
                    <ShevronDownIcon width={18} height={18} color="white" />
                  </div>
                </div>
              </div>
              {isDataOpen ? (
                <Textarea
                  placeholder="Enter data"
                  value={data}
                  onChange={(e) => handleChangeData(e)}
                />
              ) : null}
            </div>
            <Input
              label="Selector"
              placeholder="Enter selector"
              value={selector}
              onChange={(e) => handleChangeSelector(e)}
            />
          </div>
          <div className="flex justify-end">
            <div>
              <Button type="submit">Save</Button>
            </div>
          </div>
        </form>
      )}
    </Formik>
  );
};

export default ComponentsForm;
