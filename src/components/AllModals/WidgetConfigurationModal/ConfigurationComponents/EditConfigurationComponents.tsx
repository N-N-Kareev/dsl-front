"use client";

import { useEffect, useMemo, useState } from "react";
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Modal } from "@mui/material";
import { Box, Stack } from "@mui/system";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { StyledBackdrop } from "@/public/style";

import { ErrorTypography } from "@/src/components/common/CustomInput/ErrorTypography";
import { createComponentDraft } from "@/src/requests/Components/createComponentDraft";
import { deleteComponentDraft } from "@/src/requests/Components/deleteComponent";
import { updateComponentDraft } from "@/src/requests/Components/updateCurrentComponent";
import { getCurrentComponent } from "@/src/store/actions/Component/getCurrentComponent";
import { getComponents } from "@/src/store/actions/Component/getComponents";
import {
  action,
  Component,
  eventType,
} from "@/src/store/counter/componentSlice";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { MediumMUIButton, SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";

import { RemoveModal } from "../../RemoveModal/RemoveModal";
import { CustomSelect } from "./CustomSelect";
import { PopoverComponentButton } from "./PopoverButton";

interface EditConfigurationComponentsProps {
  draftId: string;
  openModal: boolean;
  handleCloseModal: () => void;
  widgetTemplateDraftId: string;
}

interface HtmlElementAttributeField {
  value: string;
}

interface ComponentFormValues extends Component {
  draftId?: string;
  sourceId?: string;
  htmlElementAttributes: string[];
  htmlElementAttributesForm: HtmlElementAttributeField[];
}

const getDefaultValues = (): ComponentFormValues => ({
  name: "",
  description: "",
  selector: "",
  handler: "",
  cssClass: "",
  data: "",
  generators: [],
  draftId: "",
  sourceId: "",
  htmlElementAttributes: [],
  htmlElementAttributesForm: [],
});

export const EditConfigurationComponents = (
  props: EditConfigurationComponentsProps,
) => {
  const { draftId, handleCloseModal, openModal, widgetTemplateDraftId } = props;

  const [removeModal, setRemoveModal] = useState(false);
  const [firstOpenTextarea, setFirstOpenTextArea] = useState(true);
  const [secondOpenTextarea, setSecondOpenTextArea] = useState(true);

  const component = useSelector(
    (state: State) => state.component,
  ) as Partial<ComponentFormValues>;

  const defaultValues = useMemo(() => getDefaultValues(), []);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ComponentFormValues>({
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "generators",
  });

  const {
    fields: htmlAttributeFields,
    append: appendHtmlAttribute,
    remove: removeHtmlAttribute,
  } = useFieldArray({
    control,
    name: "htmlElementAttributesForm",
  });

  useEffect(() => {
    if (draftId) {
      store.dispatch(getCurrentComponent(draftId));
      return;
    }

    reset(defaultValues);
  }, [draftId, reset, defaultValues]);

  useEffect(() => {
    if (!draftId) return;

    const normalizedComponent: ComponentFormValues = {
      name: component?.name ?? "",
      description: component?.description ?? "",
      selector: component?.selector ?? "",
      handler: component?.handler ?? "",
      cssClass: component?.cssClass ?? "",
      data: component?.data ?? "",
      generators: component?.generators ?? [],
      draftId: component?.draftId ?? "",
      sourceId: component?.sourceId ?? "",
      htmlElementAttributes: component?.htmlElementAttributes ?? [],
      htmlElementAttributesForm: (component?.htmlElementAttributes ?? []).map(
        (item) => ({
          value: item,
        }),
      ),
    };

    console.log("component from redux:", component);
    console.log("normalized component for form:", normalizedComponent);

    reset(normalizedComponent);
  }, [component, draftId, reset]);

  const handleSave = async (data: ComponentFormValues) => {
    const payload = {
      ...data,
      generators: data.generators ?? [],
      htmlElementAttributes: (data.htmlElementAttributesForm ?? [])
        .map((item) => item.value.trim())
        .filter(Boolean),
    };

    delete payload.htmlElementAttributesForm;

    console.log("submitted form data:", data);
    console.log("payload to api:", payload);

    if (draftId) {
      const ok = await updateComponentDraft(
        draftId,
        payload as ComponentFormValues,
      );

      if (ok) {
        await Promise.all([
          store.dispatch(getCurrentComponent(draftId)),
          store.dispatch(getComponents(widgetTemplateDraftId)),
        ]);
        handleCloseModal();
      }

      return;
    }

    const ok = await createComponentDraft(
      widgetTemplateDraftId,
      payload as ComponentFormValues,
    );

    if (ok) {
      await store.dispatch(getComponents(widgetTemplateDraftId));
      handleCloseModal();
    }
  };

  const handleDelete = async () => {
    if (!draftId) return;

    await deleteComponentDraft(draftId);
    await store.dispatch(getComponents(widgetTemplateDraftId));
    handleCloseModal();
  };

  const onSubmit: SubmitHandler<ComponentFormValues> = async (data) => {
    await handleSave(data);
  };

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems="center"
        gap="24px"
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "760px",
          padding: "24px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          background: "linear-gradient(72deg, #0A0F18 0%, #373B44 100%)",
          borderRadius: "12px",
        }}
      >
        <Stack
          justifyContent="space-between"
          sx={{ height: "100%", pt: "10px", width: "100%" }}
        >
          <Stack gap="24px">
            <form onSubmit={handleSubmit(onSubmit)}>
              <input type="hidden" {...register("draftId")} />
              <input type="hidden" {...register("sourceId")} />

              <Stack
                direction="row"
                justifyContent="space-between"
                marginBottom="10px"
              >
                <TypographyMontserrat500 fontSize="16px">
                  {draftId
                    ? component?.name || "Edit component"
                    : "New component"}
                </TypographyMontserrat500>

                <Stack direction="row" gap="14px">
                  {!!draftId && (
                    <SimpleMUIButton
                      sx={{ height: "44px" }}
                      onClick={() => setRemoveModal(true)}
                      type="button"
                    >
                      <TypographyMontserrat500 fontSize="16px">
                        Remove
                      </TypographyMontserrat500>
                    </SimpleMUIButton>
                  )}

                  <MediumMUIButton
                    sx={{ borderRadius: "6px" }}
                    type="submit"
                    disabled={isSubmitting}
                  >
                    <TypographyMontserrat500 fontSize="16px">
                      Save
                    </TypographyMontserrat500>
                  </MediumMUIButton>

                  <SimpleMUIButton
                    isicon
                    verysmall
                    onClick={handleCloseModal}
                    type="button"
                  >
                    <CrossIcon />
                  </SimpleMUIButton>
                </Stack>
              </Stack>

              <Stack
                sx={{
                  overflow: "auto",
                  maxHeight: "80vh",
                  "&::-webkit-scrollbar": {
                    width: "4px",
                  },
                  "&::-webkit-scrollbar-track": {
                    background: "transparent",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#D9D9D9",
                    borderRadius: "8px",
                  },
                  scrollbarWidth: "thin",
                  scrollbarColor: "rgba(0,0,0,.1) transparent",
                }}
              >
                <Stack sx={{ gap: "24px" }}>
                  <Stack
                    flexDirection="column"
                    sx={{ gap: "6px", position: "relative" }}
                  >
                    <TypographyMontserrat500 fontSize="14px">
                      Name
                    </TypographyMontserrat500>

                    <TextFieldConfCustom
                      placeholder="Enter name"
                      InputLabelProps={{
                        shrink: false,
                        style: { height: "34px" },
                      }}
                      sx={
                        errors.name
                          ? {
                              "& fieldset": {
                                borderColor: "#BB382F !important",
                              },
                              "&:hover fieldset": {
                                borderColor: "#BB382F !important",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#BB382F !important",
                              },
                            }
                          : undefined
                      }
                      variant="outlined"
                      inputProps={{
                        style: { height: "34px", padding: "0 14px" },
                      }}
                      {...register("name", { required: true })}
                    />

                    {errors.name && (
                      <ErrorTypography>
                        Data entered incorrectly
                      </ErrorTypography>
                    )}
                  </Stack>

                  <Stack sx={{ gap: "14px" }}>
                    <TypographyMontserrat500 fontSize="14px">
                      JS - Client - Data
                    </TypographyMontserrat500>

                    <Box
                      sx={{
                        width: "calc(100% - 28px)",
                        borderRadius: "6px",
                        padding: "14px",
                        backgroundColor: "#FFFFFF26",
                      }}
                    >
                      <Stack flexDirection="column" sx={{ gap: "14px" }}>
                        <Stack flexDirection="column" sx={{ gap: "6px" }}>
                          <Stack
                            flexDirection="row"
                            sx={{ justifyContent: "space-between" }}
                          >
                            <TypographyMontserrat500 fontSize="14px">
                              Data
                            </TypographyMontserrat500>

                            <IconButtonWithoutBackground
                              disableTouchRipple
                              onClick={() =>
                                setFirstOpenTextArea((prev) => !prev)
                              }
                              type="button"
                            >
                              <ArrowUpIcon rotate={!firstOpenTextarea} />
                            </IconButtonWithoutBackground>
                          </Stack>

                          {firstOpenTextarea && (
                            <TextFieldConfCustom
                              placeholder="Enter data"
                              InputLabelProps={{
                                shrink: false,
                                style: { height: "34px" },
                              }}
                              variant="outlined"
                              size="small"
                              inputProps={{
                                style: {
                                  height: "100px",
                                  scrollbarWidth: "none",
                                },
                              }}
                              multiline
                              rows={6}
                              {...register("data")}
                            />
                          )}
                        </Stack>

                        <Stack flexDirection="column" sx={{ gap: "6px" }}>
                          <TypographyMontserrat500 fontSize="14px">
                            Handler
                          </TypographyMontserrat500>

                          <TextFieldConfCustom
                            placeholder="Enter handler"
                            InputLabelProps={{
                              shrink: false,
                              style: { height: "34px" },
                            }}
                            variant="outlined"
                            inputProps={{
                              style: { height: "34px", padding: "0 14px" },
                            }}
                            {...register("handler")}
                          />
                        </Stack>
                      </Stack>
                    </Box>
                  </Stack>

                  <Stack flexDirection="column" sx={{ gap: "6px" }}>
                    <Stack
                      flexDirection="row"
                      sx={{ justifyContent: "space-between" }}
                    >
                      <TypographyMontserrat500 fontSize="14px">
                        Description
                      </TypographyMontserrat500>

                      <IconButtonWithoutBackground
                        disableTouchRipple
                        onClick={() => setSecondOpenTextArea((prev) => !prev)}
                        type="button"
                      >
                        <ArrowUpIcon rotate={!secondOpenTextarea} />
                      </IconButtonWithoutBackground>
                    </Stack>

                    {secondOpenTextarea && (
                      <TextFieldConfCustom
                        placeholder="Enter description"
                        InputLabelProps={{
                          shrink: false,
                          style: { height: "34px" },
                        }}
                        variant="outlined"
                        size="small"
                        inputProps={{
                          style: {
                            height: "100px",
                            scrollbarWidth: "none",
                          },
                        }}
                        multiline
                        rows={6}
                        {...register("description")}
                      />
                    )}
                  </Stack>
                </Stack>

                <Box
                  sx={{
                    width: "calc(100% - 28px)",
                    borderRadius: "6px",
                    padding: "14px",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    marginBottom: "14px",
                    marginTop: "14px",
                  }}
                >
                  <Stack flexDirection="column" sx={{ gap: "14px" }}>
                    <Stack flexDirection="column" sx={{ gap: "6px" }}>
                      <TypographyMontserrat500 fontSize="14px">
                        Selector == Component
                      </TypographyMontserrat500>

                      <TextFieldConfCustom
                        placeholder="Enter selector"
                        InputLabelProps={{
                          shrink: false,
                          style: { height: "34px" },
                        }}
                        variant="outlined"
                        inputProps={{
                          style: { height: "34px", padding: "0 14px" },
                        }}
                        {...register("selector")}
                      />
                    </Stack>

                    <Stack flexDirection="column" sx={{ gap: "6px" }}>
                      <TypographyMontserrat500 fontSize="14px">
                        CSS_Class
                      </TypographyMontserrat500>

                      <TextFieldConfCustom
                        placeholder="Enter css class"
                        InputLabelProps={{
                          shrink: false,
                          style: { height: "34px" },
                        }}
                        variant="outlined"
                        inputProps={{
                          style: { height: "34px", padding: "0 14px" },
                        }}
                        {...register("cssClass")}
                      />
                    </Stack>

                    <Stack flexDirection="column" sx={{ gap: "6px" }}>
                      <TypographyMontserrat500 fontSize="14px">
                        Source ID
                      </TypographyMontserrat500>

                      <TextFieldConfCustom
                        placeholder="Enter sourceId"
                        InputLabelProps={{
                          shrink: false,
                          style: { height: "34px" },
                        }}
                        variant="outlined"
                        inputProps={{
                          style: { height: "34px", padding: "0 14px" },
                        }}
                        {...register("sourceId")}
                      />
                    </Stack>

                    <Stack flexDirection="column" sx={{ gap: "10px" }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <TypographyMontserrat500 fontSize="14px">
                          HTML Element Attributes
                        </TypographyMontserrat500>

                        <SimpleMUIButton
                          type="button"
                          onClick={() => appendHtmlAttribute({ value: "" })}
                          sx={{ height: "36px" }}
                        >
                          <TypographyMontserrat500 fontSize="14px">
                            Add attribute
                          </TypographyMontserrat500>
                        </SimpleMUIButton>
                      </Stack>

                      {htmlAttributeFields.length > 0 ? (
                        htmlAttributeFields.map((field, index) => (
                          <Stack
                            key={field.id}
                            direction="row"
                            gap="10px"
                            alignItems="center"
                          >
                            <TextFieldConfCustom
                              placeholder="Например: data_type=String"
                              InputLabelProps={{
                                shrink: false,
                                style: { height: "34px" },
                              }}
                              variant="outlined"
                              inputProps={{
                                style: { height: "34px", padding: "0 14px" },
                              }}
                              sx={{ width: "100%" }}
                              {...register(
                                `htmlElementAttributesForm.${index}.value` as const,
                              )}
                            />

                            <SimpleMUIButton
                              type="button"
                              isicon
                              verysmall
                              onClick={() => removeHtmlAttribute(index)}
                            >
                              <CrossIcon />
                            </SimpleMUIButton>
                          </Stack>
                        ))
                      ) : (
                        <SimpleMUIButton
                          type="button"
                          onClick={() => appendHtmlAttribute({ value: "" })}
                          sx={{ width: "fit-content" }}
                        >
                          <TypographyMontserrat500 fontSize="14px">
                            Add first attribute
                          </TypographyMontserrat500>
                        </SimpleMUIButton>
                      )}
                    </Stack>

                    {fields.length ? (
                      fields.map((field, index) => (
                        <Box
                          key={field.id}
                          sx={{
                            width: "calc(100% - 28px)",
                            borderRadius: "6px",
                            padding: "14px",
                            backgroundColor: "rgba(255, 255, 255, 0.15)",
                            marginBottom: "14px",
                            marginTop: "14px",
                          }}
                        >
                          <Stack
                            flexDirection="row"
                            sx={{
                              justifyContent: "space-between",
                              marginBottom: "10px",
                              alignItems: "center",
                            }}
                          >
                            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                              events
                            </TypographyMontserrat500>

                            <PopoverComponentButton
                              append={append}
                              remove={remove}
                              index={index}
                            />
                          </Stack>

                          <Stack flexDirection="column" sx={{ gap: "6px" }}>
                            <TypographyMontserrat500 fontSize="14px">
                              event_type
                            </TypographyMontserrat500>

                            <CustomSelect
                              selected={
                                component?.generators?.[index]?.eventType ??
                                eventType.CLICK
                              }
                              menuItem={[eventType.CLICK]}
                              {...register(`generators.${index}.eventType`)}
                            />
                          </Stack>

                          <Stack
                            flexDirection="column"
                            sx={{ gap: "6px", marginTop: "6px" }}
                          >
                            <TypographyMontserrat500 fontSize="14px">
                              action
                            </TypographyMontserrat500>

                            <CustomSelect
                              selected={
                                component?.generators?.[index]?.action ??
                                action.SERVER_EVENT
                              }
                              menuItem={[action.SERVER_EVENT]}
                              {...register(`generators.${index}.action`)}
                            />
                          </Stack>

                          <Stack
                            flexDirection="column"
                            sx={{ gap: "6px", marginTop: "6px" }}
                          >
                            <TypographyMontserrat500 fontSize="14px">
                              selector
                            </TypographyMontserrat500>

                            <TextFieldConfCustom
                              placeholder="Enter selector"
                              InputLabelProps={{
                                shrink: false,
                                style: { height: "34px" },
                              }}
                              variant="outlined"
                              inputProps={{
                                style: { height: "34px", padding: "0 14px" },
                              }}
                              {...register(`generators.${index}.selector`)}
                            />
                          </Stack>
                        </Box>
                      ))
                    ) : (
                      <PopoverComponentButton
                        append={append}
                        remove={remove}
                        index={0}
                      />
                    )}
                  </Stack>
                </Box>
              </Stack>
            </form>
          </Stack>

          <RemoveModal
            openModal={removeModal}
            handleCloseModal={() => setRemoveModal(false)}
            handleDelete={handleDelete}
          />
        </Stack>
      </Stack>
    </Modal>
  );
};
