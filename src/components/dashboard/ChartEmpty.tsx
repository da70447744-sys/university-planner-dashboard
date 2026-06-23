function ChartEmpty({ message }: { message: string }) {
  return (
    <div className="flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400">
      {message}
    </div>
  )
}

export { ChartEmpty }
