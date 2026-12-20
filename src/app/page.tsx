import { search } from "./actions";
import { cats, library } from "./catalog";
import Explorer from "./explorer";
export default async function Page() {
  return (
    <Explorer
      initial={await search()}
      categories={cats}
      count={library.length}
    />
  );
}
