interface Item {
  href: string;
  icon?: {
    key: any;
    ref: any;
    props: Record<string, any>;
    _owner: any;
    _store: Record<string, any>;
  } | null;
  title: string;
  children?: Item[] | null;
}

interface SplitResult {
  staticItems: Item[];
  dynamicItems: Item[];
}

function splitItems(items: Item[]): SplitResult {
  const staticTitles = new Set([
    "My profile",
    "Employee",
    "Access settings",
    "General page",
    "Activities",
    "Create a department",
  ]);

  const staticItems: Item[] = [];
  const dynamicItems: Item[] = [];

  items.forEach((item) => {
    if (staticTitles.has(item.title)) {
      staticItems.push(item);
    } else {
      dynamicItems.push(item);
    }
  });

  return { staticItems, dynamicItems };
}
