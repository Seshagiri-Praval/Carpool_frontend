import type { ReactElement } from "react";
import React from "react";

export function RequiredSymbol():ReactElement{
   return React.createElement("span",{className:"important-symbol text-danger"},"*");
   
}