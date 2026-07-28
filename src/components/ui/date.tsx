/** @format */

"use client";

import * as React from "react";
// import { CalendarIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarCheck2Icon } from "lucide-react";

export function DatePicker() {
	const [date, setDate] = React.useState<Date>();

	return (
		<div className='w-full '>
			<Popover>
				<PopoverTrigger asChild className='w-full h-full'>
					<Button
						variant={"ghost"}
						className={cn(
							"w-full h-full flex justify-center text-center font-normal ",
							!date && "text-muted-foreground",
						)}>
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className='w-full h-full ' align='center'>
					<Calendar
						mode='single'
						selected={date}
						onSelect={setDate}
						initialFocus
					/>
				</PopoverContent>
			</Popover>
		</div>
	);
}
