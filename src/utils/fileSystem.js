export function findCurrentLocationFileInfo(id, data) {
  for (let index = 0; index < data.length; index++) {
    const element = data[index];
    if (element.id === id) {
      return element
    }
    if (element?.children) {
      let returnVal = findCurrentLocationFileInfo(id, element.children)
      if (returnVal) {
        return returnVal;
      }
    } else {
      return null;
    }

  }
}

export function formatData(fileData) {
  return fileData.sort((a, b) => {
    if (a.isFolder !== b.isFolder) {
        return b.isFolder - a.isFolder; }
    return a.name.localeCompare(b.name);
});
}

export function getFormatedCurrLocData(id, data) {
  if (id) {
    const fileData = findCurrentLocationFileInfo(id, data);
    fileData.children = formatData(fileData?.children||[]);
    return fileData;
  } else {
    throw new Error("Please provide Id")
  }
}


export function debounce (fn, delay) {
  
}

export function throttle(fn, delay) {
  
}