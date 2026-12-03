const postDateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostDate({ date }: { date: string }) {
  const value = new Date(date);
  if (!Number.isFinite(value.getTime())) return null;

  return <time dateTime={date}>{postDateFormat.format(value)}</time>;
}
