"use client";

import {Autocomplete, AutocompleteItem} from "@heroui/react";

import { data } from "@/data/data";
import React from "react";

interface NameListProps {
  onSelectionChange?: (key: string | null) => void;
}

export default function App({ onSelectionChange }: NameListProps) {
  const names = [...new Set(data.map((report) => report.GC))];

  const onChange = (key: React.Key | null) => {
    console.log("Selected GC:", key);
    onSelectionChange?.(key as string | null);
  };


  return (
    <Autocomplete
      className="max-w-xs"
      defaultItems={names.map((name) => ({ label: name, key: name }))}
      label="Favorite GC"
      placeholder="Search a GC"
      onChange={onChange}
    >
      {(animal) => <AutocompleteItem key={animal.key}>{animal.label}</AutocompleteItem>}
    </Autocomplete>
  );
}
