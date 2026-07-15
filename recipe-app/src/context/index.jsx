import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailData, setRecipeDetailData] = useState(null);
  const [favoritesList, setFavoritesList] = useState([]);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        `https://forkify-api.jonas.io/api/v2/recipes?search=${searchParam}`,
      );
      const data = await response.json();
      if (data?.data?.recipes) {
        setRecipeList(data?.data?.recipes);
        setLoading(false);
        setSearchParam("");
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      setSearchParam("");
    }
  }
  function handleAddToFavorites(getCurrentItem) {
    let copyFavList = [...favoritesList];
    const index = copyFavList.findIndex(
      (item) => item.id === getCurrentItem.id,
    );
    if (index === -1) {
      copyFavList.push(getCurrentItem);
    } else {
      copyFavList.splice(index, 1);
    }
    setFavoritesList(copyFavList);
  }
  return (
    <GlobalContext.Provider
      value={{
        searchParam,
        loading,
        recipeList,
        setSearchParam,
        handleSubmit,
        recipeDetailData,
        setRecipeDetailData,
        handleAddToFavorites,
        favoritesList,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
