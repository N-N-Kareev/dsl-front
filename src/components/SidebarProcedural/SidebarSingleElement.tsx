import { TypographyMontserrat400 } from '@/src/styles/muiStyledGlobal';
import { Button, Stack } from '@mui/material';
import { SidebarElementInterface } from './interfaces';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { sanitizePath } from '@/src/helpers/basePrefix';
// import { checkRole } from '@/src/requests/checkRole';

export const SidebarSingleElement = ({
  sidebarElement,
  barOpen,
  setBarOpen,
  pathname,
  role
}: {
  sidebarElement: SidebarElementInterface;
  barOpen: boolean;
  setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  pathname: string;
  role: string;
}) => {
  const containsTree: boolean = sidebarElement.subElements.length > 0;
  const depParams = useSearchParams();
  const depId = depParams.get('departmentId');
  useEffect(() => {
    if (sidebarElement.department && depId) {
      sidebarElement.id === depId
        ? (sidebarElement.opened = true)
        : (sidebarElement.opened = false);
      setExpanded(
        containsTree
          ? sidebarElement.opened !== undefined && sidebarElement.opened
          : null
      );
    }
  }, [depParams]);
  const [expanded, setExpanded] = useState<boolean | null>(
    containsTree
      ? sidebarElement.opened !== undefined && sidebarElement.opened
      : null
  );
  // const pathname = usePathname();

  const toggleExpanded = (currentExpand: boolean) => {
    if (!currentExpand) {
      setExpanded(true);
    } else {
      setExpanded(false);
    }
  };
  const router = useRouter();
  const [url, setUrl] = useState<string>('');
  const [slicedPathName, setSlicedPathName] = useState<string>('');

  useEffect(() => {
    const link = window.location.pathname;
    if (process.env.NODE_ENV !== 'production') {
      setUrl(link);
      setSlicedPathName(pathname);
    }

    if (process.env.NODE_ENV === 'production') {
      setUrl(link.replace('/lowcode', ''));
      setSlicedPathName(pathname.replace('/lowcode', ''));
    }
  }, [pathname]);
  const disableForUser =
    !!role && role !== 'Administrator' && sidebarElement.path === '/activities';
  // if (isLoading) {
  //   return null;
  // }
  return (
    <Stack
      flexDirection={'column'}
      sx={{
        gap: '1px',
        width: '100%',
        background: disableForUser ? '#959595' : ''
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
                sidebarElement.path === `${url}/?departmentId=${depId}` ||
                sidebarElement.path === slicedPathName ||
                sidebarElement.path ===
                  `${slicedPathName}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '8px',
                      height: '34px',
                      background: !disableForUser ? '#2A2B6B' : ''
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
                sidebarElement.path === `${url}/?departmentId=${depId}` ||
                sidebarElement.path === slicedPathName ||
                sidebarElement.path ===
                  `${slicedPathName}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      width: barOpen ? '310px' : '120px',
                      height: '34px',
                      background: !disableForUser
                        ? 'rgba(42, 43, 107, 0.6)'
                        : ''
                    }
                  : {},
              gap: '10px'
            }}
          >
            <Button
              disabled={disableForUser}
              sx={{
                display: 'flex',
                flexDirection: 'row',
                gap: '10px',
                justifyContent: 'start',
                width: '100%',
                height: '100%',
                padding: '0',
                paddingLeft:
                  sidebarElement.position === 1
                    ? 0
                    : sidebarElement.position === 3
                      ? '68px'
                      : '40px'
              }}
              disableTouchRipple
              onClick={
                expanded !== null
                  ? () => {
                      toggleExpanded(expanded);
                    }
                  : () => {
                      sidebarElement.path !== '/404'
                        ? sidebarElement.path.includes('departmentId')
                          ? router.push(sanitizePath(`${sidebarElement.path}`))
                          : router.push(
                              sanitizePath(
                                `${sidebarElement.path}?departmentId=${depId}`
                              )
                            )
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
                sidebarElement.path === `${url}/?departmentId=${depId}` ||
                sidebarElement.path === slicedPathName ||
                sidebarElement.path ===
                  `${slicedPathName}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '8px',
                      height: '34px',
                      background: !disableForUser ? '#2A2B6B' : ''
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
                sidebarElement.path === slicedPathName ||
                sidebarElement.path ===
                  `${slicedPathName}/?departmentId=${depId}`
                  ? {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      width: barOpen ? '310px' : '120px',
                      height: '34px'
                      // background: 'rgba(42, 43, 107, 0.6)'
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
                  width: '100%'
                }}
              >
                <SidebarSingleElement
                  role={role}
                  pathname={pathname}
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
