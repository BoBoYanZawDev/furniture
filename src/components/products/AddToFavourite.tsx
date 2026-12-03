import { Button } from "../ui/button";
import { Icons } from "../icons";
import { cn } from "@/lib/utils";
import { useFetcher } from "react-router";

interface FavouriteProp extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  productId: string;
  rating: number;
  isFavourite?: boolean;
}

function AddToFavourite({
  productId,
  rating,
  isFavourite,
  className,
  ...props
}: FavouriteProp) {
  const fetcher = useFetcher({ key: `product:${productId}` });

  let favourite = isFavourite ;
  if(fetcher.formData){
    favourite = fetcher.formData.get("favourite") === "true";
  }

  return (
    <fetcher.Form method="post" >
      <div>
        <Button
          variant="secondary"
          size="icon"
          name="favourite"
          value={favourite ? "false" : "true"}
          title={favourite ? "Remove from favourite" : "Add to favourite"}
          className={cn("size-8 shrink-0 cursor-pointer", className)}
          {...props}
        >
          {favourite ? (
            <Icons.heartFill className="size-4 text-red-500" />
          ) : (
            <Icons.heart className="size-4" />
          )}
        </Button>
      </div>
    </fetcher.Form>
  );
}

export default AddToFavourite;
