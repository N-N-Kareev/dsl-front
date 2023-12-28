import { TypographyMontserrat400 } from '@/src/styles/muiStyledGlobal';
import { Button, Stack } from '@mui/material';
import { SidebarElementInterface } from './interfaces';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const SidebarSingleElement = ({
  sidebarElement,
  barOpen,
  setBarOpen
}: {
  sidebarElement: SidebarElementInterface;
  barOpen: boolean;
  setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const containsTree: boolean = sidebarElement.subElements.length > 0;

  const [expanded, setExpanded] = useState<boolean | null>(
    containsTree
      ? sidebarElement.opened !== undefined && sidebarElement.opened
      : null
  );

  const toggleExpanded = (currentExpand: boolean) => {
    if (!currentExpand) {
      setExpanded(true);
    } else {
      setExpanded(false);
    }
  };

  const router = useRouter();
  const [url, setUrl] = useState<string>('');

  const depParams = useSearchParams();
  const depId = depParams.get('departmentId');
  // console.log(depId);

  useEffect(() => {
    const link = window.location.pathname;
    if (process.env.NODE_ENV !== 'production') {
      setUrl(link);
    }

    if (process.env.NODE_ENV === 'production') {
      setUrl(link.replace('/lowcode', ''));
    }
  }, []);

  // if (depId === '9911f9ff-7ce7-4465-88bc-b5635692cf9a') {
  //   console.log('sidebarElement.path:', sidebarElement.path);
  //   console.log('combined path:', `${url}/?departmentId=${depId}`);
  // }

  if (sidebarElement.path === `${url}/?departmentId=${depId}`) {
    console.log('sidebarElement.path:', sidebarElement.path);
    console.log('combined path:', `${url}/?departmentId=${depId}`);
  }

  return (
    <Stack
      flexDirection={'column'}
      sx={{
        gap: '1px'
        // backgroundColor: 'red'
      }}
    >
      {barOpen ? (
        <Stack
          flexDirection={'row'}
          sx={{
            justifyContent: 'start',
            height: '34px'
          }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              position: 'relative',
              height: '34px',
              justifyContent: 'start',
              alignItems: 'center',
              '&::before':
                sidebarElement.path === url ||
                sidebarElement.path === `${url}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '8px',
                      height: '34px',
                      background: '#2A2B6B'
                    }
                  : {}
            }}
          ></Stack>
          <Stack
            flexDirection={'row'}
            sx={{
              position: 'relative',
              alignItems: 'center',
              width: '100%',
              height: '100%',
              '&::before':
                sidebarElement.path === url ||
                sidebarElement.path === `${url}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      width: barOpen ? '310px' : '120px',
                      height: '34px',
                      background: 'rgba(42, 43, 107, 0.6)'
                    }
                  : {},
              gap: '10px'
            }}
          >
            <Button
              sx={{
                display: 'flex',
                flexDirection: 'row',
                gap: '10px',
                justifyContent: 'start',
                width: '100%',
                height: '100%',
                padding: '0'
              }}
              disableTouchRipple
              onClick={
                expanded !== null
                  ? () => {
                      toggleExpanded(expanded);
                    }
                  : () => {
                      if (sidebarElement.id !== undefined) {
                        console.log(
                          `${url}/?departmentId=${sidebarElement.id}`
                        );
                      }

                      sidebarElement.path !== '/404'
                        ? router.push(sanitizePath(sidebarElement.path))
                        : {};
                    }
              }
            >
              <Stack
                sx={{
                  height: '100%',
                  marginLeft: '30px',
                  alignItems: 'center',
                  flexDirection: 'row'
                }}
              >
                {sidebarElement.icon}
              </Stack>
              <TypographyMontserrat400
                sx={{
                  fontSize: '16px',
                  color: 'white',
                  textTransform: 'none'
                }}
              >
                {sidebarElement.title}
              </TypographyMontserrat400>
              {expanded !== null ? (
                expanded ? (
                  <ArrowUpIcon />
                ) : (
                  <ArrowRightIcon />
                )
              ) : null}
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Stack
          flexDirection={'row'}
          sx={{
            justifyContent: 'start',
            height: '34px'
          }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              position: 'relative',
              height: '34px',
              justifyContent: 'start',
              alignItems: 'center',
              '&::before':
                sidebarElement.path === url ||
                sidebarElement.path === `${url}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '8px',
                      height: '34px',
                      background: '#2A2B6B'
                    }
                  : {}
            }}
          ></Stack>
          <Stack
            flexDirection={'row'}
            sx={{
              position: 'relative',
              alignItems: 'center',
              width: '100%',
              height: '100%',
              '&::before':
                sidebarElement.path === url ||
                sidebarElement.path === `${url}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      width: barOpen ? '310px' : '120px',
                      height: '34px',
                      background: 'rgba(42, 43, 107, 0.6)'
                    }
                  : {},
              gap: '10px'
            }}
          >
            <Button
              sx={{
                display: 'flex',
                flexDirection: 'row',
                gap: '10px',
                justifyContent: 'start',
                width: '100%',
                height: '100%',
                padding: '0'
              }}
              disableTouchRipple
              onClick={
                expanded !== null
                  ? () => {
                      toggleExpanded(expanded);
                    }
                  : () => {
                      console.log(sanitizePath(sidebarElement.path));
                      setBarOpen(true);
                      //   router.push(sanitizePath(sidebarElement.path));
                    }
              }
            >
              <Stack
                sx={{
                  height: '100%',
                  marginLeft: '30px',
                  alignItems: 'center',
                  flexDirection: 'row'
                }}
              >
                {sidebarElement.icon}
              </Stack>
              {expanded !== null ? (
                expanded ? (
                  <ArrowUpIcon />
                ) : (
                  <ArrowRightIcon />
                )
              ) : null}
            </Button>
          </Stack>
        </Stack>
      )}
      {expanded
        ? sidebarElement.subElements.map((subElement, subElementKey) => {
            return (
              <Stack
                key={subElementKey}
                flexDirection={'column'}
                sx={{
                  paddingLeft: barOpen ? '30px' : '0px'
                  //   backgroundColor: 'blue'
                }}
              >
                <SidebarSingleElement
                  sidebarElement={subElement}
                  barOpen={barOpen}
                  setBarOpen={setBarOpen}
                />
              </Stack>
            );
          })
        : null}
    </Stack>
  );
};
