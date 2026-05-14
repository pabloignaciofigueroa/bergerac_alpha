import tokens from "./creative.tokens.json";
import sections from "./creative.sections.json";

const DEFAULT_SECTION = {
  enabled: false,
  background: null,
  elements: []
};

const BACKGROUND_TYPE_CLASS = {
  asset: "creative-background--asset",
  image: "creative-background--asset",
  gradient: "creative-background--gradient",
  color: "creative-background--color"
};

const ELEMENT_TYPE_CLASS = {
  stripe: "creative-stripe",
  blob: "creative-blob",
  circle: "creative-circle",
  diagonal: "creative-diagonal",
  grid: "creative-grid",
  topographic: "creative-topographic",
  piece: "creative-piece",
  panel: "creative-panel",
  orbit: "creative-orbit",
  asset: "creative-asset",
  image: "creative-asset"
};

export function getCreativeTokens() {
  return tokens;
}

export function getCreativeSections() {
  return sections;
}

export function getCreativeSection(sectionName) {
  if (!sectionName || !sections[sectionName]) {
    return DEFAULT_SECTION;
  }

  return {
    ...DEFAULT_SECTION,
    ...sections[sectionName],
    elements: Array.isArray(sections[sectionName].elements)
      ? sections[sectionName].elements
      : []
  };
}

export function getColorToken(color) {
  if (!color) {
    return null;
  }

  return tokens.colors[color] || color;
}

export function getCreativeElements(sectionName) {
  const section = getCreativeSection(sectionName);

  if (!section.enabled) {
    return [];
  }

  return section.elements.map((element, index) => ({
    id: element.id || `${sectionName}-creative-element-${index + 1}`,
    ...element
  }));
}

export function getCreativeBackground(sectionName) {
  const section = getCreativeSection(sectionName);

  if (!section.enabled || !section.background) {
    return null;
  }

  return section.background;
}

export function getCreativeElementClass(element) {
  const typeClass = ELEMENT_TYPE_CLASS[element.type] || "creative-custom";
  return `creative-element ${typeClass} ${element.className || ""}`.trim();
}

export function getCreativeBackgroundClass(background) {
  const typeClass = BACKGROUND_TYPE_CLASS[background.type] || "creative-background--custom";
  return `creative-background ${typeClass}`;
}

export function getCreativeElementStyle(element) {
  const style = {
    ...element.position,
    width: element.size?.width,
    height: element.size?.height,
    opacity: element.opacity,
    mixBlendMode: element.blendMode,
    zIndex: element.zIndex,
    background: getElementBackground(element),
    border: element.border,
    boxShadow: element.shadow,
    backgroundImage: element.src && element.type === "panel" ? `url("${element.src}")` : undefined,
    backgroundSize: element.backgroundSize || "cover",
    backgroundPosition: element.backgroundPosition || "center",
    backgroundRepeat: "no-repeat",
    objectFit: element.objectFit,
    objectPosition: element.objectPosition,
    "--creative-color": getColorToken(element.color),
    "--creative-overlay-opacity": element.overlayOpacity,
    "--creative-overlay-color": element.overlayColor || "rgba(0, 0, 0, 1)"
  };

  if (element.radius) {
    style.borderRadius = element.radius;
  }

  if (element.blur) {
    style.filter = `blur(${element.blur})`;
  }

  if (element.filter) {
    style.filter = style.filter
      ? `${style.filter} ${element.filter}`
      : element.filter;
  }

  const transforms = [];
  if (element.translate) {
    transforms.push(`translate(${element.translate})`);
  }
  if (element.rotate) {
    transforms.push(`rotate(${element.rotate})`);
  }
  if (element.scale) {
    transforms.push(`scale(${element.scale})`);
  }
  if (element.skew) {
    transforms.push(`skew(${element.skew})`);
  }
  if (element.transform) {
    transforms.push(element.transform);
  }
  if (transforms.length) {
    style.transform = transforms.join(" ");
  }

  if (element.clipPath) {
    style.clipPath = element.clipPath;
  }

  return cleanStyle({
    ...style,
    ...element.style
  });
}

export function getCreativeBackgroundStyle(background) {
  const style = {
    opacity: background.opacity,
    mixBlendMode: background.blendMode,
    background: getBackgroundValue(background),
    backgroundImage: background.src ? `url("${background.src}")` : undefined,
    backgroundSize: background.size || "cover",
    backgroundPosition: background.position || "center",
    backgroundRepeat: background.repeat || "no-repeat"
  };

  return cleanStyle(style);
}

export function styleObjectToString(style) {
  return Object.entries(style)
    .map(([property, value]) => `${toKebabCase(property)}: ${value}`)
    .join("; ");
}

function getElementBackground(element) {
  if (element.background) {
    return getColorToken(element.background);
  }

  if (["grid", "topographic", "orbit"].includes(element.type)) {
    return undefined;
  }

  if (element.src) {
    return undefined;
  }

  return getColorToken(element.color);
}

function getBackgroundValue(background) {
  if (background.value) {
    return background.value;
  }

  if (background.color) {
    return getColorToken(background.color);
  }

  return undefined;
}

function cleanStyle(style) {
  return Object.fromEntries(
    Object.entries(style).filter(([, value]) => value !== undefined && value !== null && value !== "")
  );
}

function toKebabCase(property) {
  if (property.startsWith("--")) {
    return property;
  }

  return property.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
}
