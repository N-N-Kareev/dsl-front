'use client';

import { useEffect, useState } from "react";

import { Box, IconButton, Typography } from "@mui/material";

import { openSideBar } from "./constants";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";

import { style } from "./style";
import css from "./SideBarDashboard.module.css";

export const SideBarDashboard = (): JSX.Element => {
  const [url, setUrl] = useState<string>('');
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [subMenuOpen, setSubMenuOpen] = useState<boolean>(false);
  const [subSubMenuOpen, setSubSubMenuOpen] = useState<number[] | null>(null);

  useEffect(() => {
    const link = window.location.pathname;
    setUrl(link);
  }, []);

  const toggleSubMenu = () => {
    setSubMenuOpen(!subMenuOpen);
  };

  const toggleSubSubMenu = (index: number) => {
    setSubSubMenuOpen((prevSubSubMenuOpen) => {
      if (prevSubSubMenuOpen && prevSubSubMenuOpen.find((item) => item === index)) {
        return prevSubSubMenuOpen.filter((item) => item !== index);
      } else if (prevSubSubMenuOpen) {
        return [...prevSubSubMenuOpen, index];
      } else {
        return [index];
      }
    });
  }

  return (
    <Box className={openBar ? css.openedSideBar : css.closedSideBar}>
      <Box sx={style.header}>
        <Box sx={openBar ? style.wrapperTitle : style.closedWrapperTitle}>
          <Typography sx={style.dsl}>
            DSL
          </Typography>
          <Box sx={style.panelWrapper}>
            <Typography sx={style.panel}>
              PANEL
            </Typography>
          </Box>
        </Box>
        {openBar && (
          <IconButton
            sx={style.button}
            onClick={() => {
              setOpenBar(!openBar);
            }}
            disableTouchRipple={true}
          >
            <MenuOpenIcon />
          </IconButton>
        )
        }
      </Box>
      <Box sx={style.linksWrapper}>
        {openSideBar.map((item, index) => {
          const isLinkActive = item.path === url;
          const isPosition1 = item.position === 1;
          const isPosition2 = item.position === 2;
          const isPosition3 = item.position === 3;
          const shouldRender = openBar && (isPosition1 || isPosition2 || isPosition3);

          return shouldRender ? (
            <Box>
              <Box
                key={index}
                sx={{
                  ...(isPosition1 && style.link),
                  ...(isPosition2 && style.link2),
                  ...(isLinkActive && style.linkActive)
                }}
              >
                <Box sx={style.titleWrapper}>
                  {item.icon}
                  <Typography sx={style.title}>
                    {item.title}
                  </Typography>
                </Box>
                {item.subMenu && (
                  <IconButton
                    sx={style.button}
                    onClick={toggleSubMenu}
                    disableTouchRipple={true}
                  >
                    {subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
                  </IconButton>
                )}
              </Box>
              <Box>
                {item.subMenu && subMenuOpen && (
                  <Box>
                    {item.subMenu.map((subItem, subIndex) => {
                      const isLinkActive2 = subItem.path === url;
                      const isPosition22 = subItem.position === 2;
                      return (
                        <Box>
                          <Box
                            key={subIndex}
                            sx={{
                              ...(isPosition22 && style.link2),
                              ...(isLinkActive2 && style.linkActive),
                            }}
                          >
                            <Box sx={style.titleWrapper}>
                              {subItem.icon}
                              <Typography sx={style.title}>
                                {subItem.title}
                              </Typography>
                            </Box>
                            {subItem.subMenu && (
                              <IconButton
                                sx={style.button}
                                onClick={() => {
                                  toggleSubSubMenu(subIndex);
                                }}
                                disableTouchRipple={true}
                              >
                                {subSubMenuOpen?.find((elm) => elm === subIndex) ? <ArrowUpIcon /> : <ArrowRightIcon />}
                              </IconButton>
                            )}
                          </Box>
                          {
                            subItem.subMenu && subSubMenuOpen?.find((elm) => elm === subIndex) && (
                              <Box>
                                {
                                  subItem.subMenu.map((subSubItem, subSubUndex) => {
                                    const isLinkActive3 = subSubItem.path === url;
                                    const isPosition32 = subSubItem.position === 3;
                                    return (
                                      <Box
                                        sx={{
                                          ...(isPosition32 && style.link3),
                                          ...(isLinkActive3 && style.linkActive),
                                        }}
                                      >
                                        <Box sx={style.titleWrapper}>
                                          {subSubItem.icon}
                                          <Typography sx={style.title}>
                                            {subSubItem.title}
                                          </Typography>
                                        </Box>
                                      </Box>
                                    )
                                  })
                                }
                              </Box>
                            )
                          }
                        </Box>
                      )
                    })}
                  </Box>
                )}
              </Box>
            </Box>
          ) : (
            <Box>
              <Box
                key={index}
                sx={style.closedLink}
              >
                <IconButton
                  sx={style.button}
                  onClick={() => {
                    setOpenBar(!openBar);
                  }}
                  disableTouchRipple={true}
                >
                  {item.icon}
                </IconButton>
                {item.subMenu && (
                  <IconButton
                    sx={style.button}
                    onClick={toggleSubMenu}
                    disableTouchRipple={true}
                  >
                    {subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
                  </IconButton>
                )}
              </Box>
              <Box>
                {item.subMenu && subMenuOpen && (
                  <Box>
                    {item.subMenu.map((subItem, subIndex) => {
                      return (
                        <Box>
                          <Box
                            key={subIndex}
                            sx={style.closedLink}
                          >
                            <IconButton
                              sx={style.button}
                              onClick={() => {
                                setOpenBar(!openBar);
                              }}
                              disableTouchRipple={true}
                            >
                              {subItem.icon}
                            </IconButton>
                            {subItem.subMenu && (
                              <IconButton
                                sx={style.button}
                                onClick={() => {
                                  toggleSubSubMenu(subIndex);
                                }}
                                disableTouchRipple={true}
                              >
                                {subSubMenuOpen?.find((elm) => elm === subIndex) ? <ArrowUpIcon /> : <ArrowRightIcon />}
                              </IconButton>
                            )}
                          </Box>
                          {
                            subItem.subMenu && subSubMenuOpen?.find((elm) => elm === subIndex) && (
                              <Box>
                                {
                                  subItem.subMenu.map((subSubItem, subSubUndex) => {
                                    return (
                                      <Box
                                        sx={style.closedLink}
                                      >
                                        <IconButton
                                          sx={style.button}
                                          onClick={() => {
                                            setOpenBar(!openBar);
                                          }}
                                          disableTouchRipple={true}
                                        >
                                          {subSubItem.icon}
                                        </IconButton>
                                      </Box>
                                    )
                                  })
                                }
                              </Box>
                            )
                          }
                        </Box>
                      )
                    })}
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}