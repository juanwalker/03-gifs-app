import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { PreviousSearches } from "./gifs/PreviousSearches";
import { GifList } from "./gifs/GifList";
import { useGifs } from "./gifs/useGifs";
export const GifsApp = () => {
  const { gifs, previousTerms, handleSearch, handleTermClicked } = useGifs();

  return (
    <>
      {/*Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y comparte el gif perfecto"
      ></CustomHeader>
      {/*Search */}
      <SearchBar
        placeHolder="Buscador de gifs"
        onQuery={handleSearch}
      ></SearchBar>

      {/* Busquedas previas */}

      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* Gifs */}
      <GifList gifs={gifs}></GifList>
    </>
  );
};
