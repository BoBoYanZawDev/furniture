import { useIsFetching, useMutation } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { Icons } from "../icons";
import { cn } from "@/lib/utils";
import { favouriteProduct, queryClient } from "@/api/query";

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

  const isFetching = useIsFetching() > 0;

  let favourite = isFavourite;

  const { isPending, mutate } = useMutation({
    mutationFn: async () => {
      return await favouriteProduct({
        productId: Number(productId),
        favourite: !isFavourite,
      });
    },
    // onSuccess: (data) => {
    //     console.log("favouriteProduct success", data);
    // },
    // onError: (error) => {
    //     console.error("favouriteProduct error", error);
    // },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", "detail", Number(productId)],
      });
    },
  });

  if (isPending || isFetching) {
    favourite = !isFavourite;
  }

  return (
    <div>
      <Button
        variant="secondary"
        size="icon"
        name="favourite"
        onClick={() => {
          mutate();
        }}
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
  );
}

export default AddToFavourite;
