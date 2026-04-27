import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardContent,
} from "../ui/card";

type Props = {
  title: string;
  content: string | number | undefined;
  info?: string | null;
};

export function DashCard({ title, content, info = null }: Props) {
  return (
    <Card className="transition-all duration-200 hover:shadow-md border border-muted/40">
      
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-3xl font-bold tracking-tight">
          {content ?? ""}
        </p>
      </CardContent>

      <CardFooter>
        <p className="text-xs text-muted-foreground">
          {info ?? ""}
        </p>
      </CardFooter>

    </Card>
  );
}
