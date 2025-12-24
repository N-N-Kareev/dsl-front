export const iconsStore = [
  {
    id: "zq8nd4k9",
    name: "AppInterfaceIcon",
    url: "/icons/flowchartBlock/AppInterfaceIcon.tsx",
  },
  {
    id: "t3l5xv0r",
    name: "BookAndPeopleIcon",
    url: "/icons/flowchartBlock/BookAndPeopleIcon.tsx",
  },
  {
    id: "h92fm7ce",
    name: "BookBlackWhiteIcon",
    url: "/icons/flowchartBlock/BookBlackWhiteIcon.tsx",
  },
  {
    id: "p0cxtk3j",
    name: "BookBlackWhiteUserIcon",
    url: "/icons/flowchartBlock/BookBlackWhiteUserIcon.tsx",
  },
  {
    id: "r5gmvq28",
    name: "BookIcon",
    url: "/icons/flowchartBlock/BookIcon.tsx",
  },
  {
    id: "u8s9yfwl",
    name: "BookIcon2",
    url: "/icons/flowchartBlock/BookIcon2.tsx",
  },
  {
    id: "a6ktjzqn",
    name: "BookOpenedIcon",
    url: "/icons/flowchartBlock/BookOpenedIcon.tsx",
  },
  {
    id: "j1qpxcme",
    name: "BrowserUI2Icon",
    url: "/icons/flowchartBlock/BrowserUI2Icon.tsx",
  },
  {
    id: "v4wl9hz2",
    name: "BrowserUI3Icon",
    url: "/icons/flowchartBlock/BrowserUI3Icon.tsx",
  },
  {
    id: "kbz01n7r",
    name: "BrowserUI4Icon",
    url: "/icons/flowchartBlock/BrowserUI4Icon.tsx",
  },
  {
    id: "eqm9t6wd",
    name: "BrowserUIIcon",
    url: "/icons/flowchartBlock/BrowserUIIcon.tsx",
  },
  {
    id: "d4s8zvcy",
    name: "ClipPinIcon",
    url: "/icons/flowchartBlock/ClipPinIcon.tsx",
  },
  {
    id: "mnj0rkx2",
    name: "ConfigurationIcon",
    url: "/icons/flowchartBlock/ConfigurationIcon.tsx",
  },
  {
    id: "lxq3fvbg",
    name: "ConnectionPointTwoIcon",
    url: "/icons/flowchartBlock/ConnectionPointTwoIcon.tsx",
  },
  {
    id: "b2zgq4wa",
    name: "DeviceIcon",
    url: "/icons/flowchartBlock/DeviceIcon.tsx",
  },
  {
    id: "y50ptndh",
    name: "DviRepo2Icon",
    url: "/icons/flowchartBlock/DviRepo2Icon.tsx",
  },
  {
    id: "c3uxmv7e",
    name: "DviRepo3Icon",
    url: "/icons/flowchartBlock/DviRepo3Icon.tsx",
  },
  {
    id: "nf91zqkr",
    name: "DviRepoIcon",
    url: "/icons/flowchartBlock/DviRepoIcon.tsx",
  },
  {
    id: "xtgwlb6c",
    name: "FirefoxIcon",
    url: "/icons/flowchartBlock/FirefoxIcon.tsx",
  },
  {
    id: "qz8cv35j",
    name: "Hdmi2Icon",
    url: "/icons/flowchartBlock/Hdmi2Icon.tsx",
  },
  {
    id: "i0w5rnek",
    name: "Hdmi3Icon",
    url: "/icons/flowchartBlock/Hdmi3Icon.tsx",
  },
  {
    id: "g12ymu3d",
    name: "HdmiIcon",
    url: "/icons/flowchartBlock/HdmiIcon.tsx",
  },
  {
    id: "oknzt9qv",
    name: "HealthBlack2Icon",
    url: "/icons/flowchartBlock/HealthBlack2Icon.tsx",
  },
  {
    id: "s4mch7xb",
    name: "HealthBlackIcon",
    url: "/icons/flowchartBlock/HealthBlackIcon.tsx",
  },
  {
    id: "wq6j0zpl",
    name: "HealthBuildIcon",
    url: "/icons/flowchartBlock/HealthBuildIcon.tsx",
  },
  {
    id: "z7yrtpq3",
    name: "HealthCare2Icon",
    url: "/icons/flowchartBlock/HealthCare2Icon.tsx",
  },
  {
    id: "le9mxwgv",
    name: "HealthCareIcon",
    url: "/icons/flowchartBlock/HealthCareIcon.tsx",
  },
  {
    id: "u5djx07q",
    name: "HealthInjectionIcon",
    url: "/icons/flowchartBlock/HealthInjectionIcon.tsx",
  },
  {
    id: "f30qlkcz",
    name: "HealthWindowIcon",
    url: "/icons/flowchartBlock/HealthWindowIcon.tsx",
  },
  {
    id: "v82rn3ya",
    name: "HealthWorkerIcon",
    url: "/icons/flowchartBlock/HealthWorkerIcon.tsx",
  },
  {
    id: "y9zjtw1m",
    name: "HealthYellowBuildIcon",
    url: "/icons/flowchartBlock/HealthYellowBuildIcon.tsx",
  },
  {
    id: "m0kdx6qr",
    name: "HeartIcon",
    url: "/icons/flowchartBlock/HeartIcon.tsx",
  },
  {
    id: "",
    name: "",
    url: "/icons/flowchartBlock/.tsx",
  },
];

import * as AllIcons from "../../public/icons/flowchartBlock";

export const getAllIcons = () => {
  return iconsStore.map(({ id, name }) => {
    const IconComponent = AllIcons[name as keyof typeof AllIcons];
    return {
      id,
      name,
      IconComponent,
    };
  });
};

export const getIconById = (id: string) => {
  const iconMeta = iconsStore.find((icon) => icon.id === id);
  if (!iconMeta) return null;

  try {
    const IconComponent = AllIcons[iconMeta.name as keyof typeof AllIcons];
    if (!IconComponent) {
      console.error(`Icon ${iconMeta.name} not found`);
      return null;
    }
    return IconComponent;
  } catch (error) {
    console.error(`Error loading icon ${iconMeta.name}:`, error);
    return null;
  }
};
