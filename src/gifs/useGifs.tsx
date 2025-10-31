import { useState } from "react";
import type { Gif } from "./interfaces/gif.interface";
import { getGifsByQuery } from "./actions/get-gifs-by-query.action";

export const useGifs = () => {
  const [previousTerms, setPreviousTerms] = useState(["dragon ball z"]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClicked = async (term: string) => {
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
  };

  const handleSearch = async (query: string = "") => {
    query = query.trim().toLowerCase();
    if (query.length === 0) return;
    if (previousTerms.includes(query)) return;
    setPreviousTerms([query, ...previousTerms].splice(0, 7));
    const gifs = await getGifsByQuery(query);
    setGifs(gifs);
  };

  return { gifs, previousTerms, handleSearch, handleTermClicked };
};
