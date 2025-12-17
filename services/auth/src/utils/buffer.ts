import DataUriParser from "datauri/parser.js";
import path from "path";

const getBuffer = (file: any) => {
  const parser = new DataUriParser();

  const exeName = path.extname(file.originalname).toString();

  return parser.format(exeName, file.buffer);
};

export default getBuffer;
