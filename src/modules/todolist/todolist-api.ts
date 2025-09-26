import {infiniteQueryOptions, queryOptions} from "@tanstack/react-query";
import {apiInstance} from "../../shared/api/api-instance.ts";

const BASE_API = ' http://localhost:3000'


type PaginatedData<T> = {
    data: T
    first: number
    prev: number | null,
    next: number | null,
    last: number
    pages: number
    items: number
}


type Todo = {
    id: number
    label: string
    done: boolean
}

export const todolistApi = {


    todolistInfinityQueryOptions: () => {
        return infiniteQueryOptions({
            initialPageParam: 1,
            getNextPageParam: (result) => result.next,
            queryKey: ['todo', 'list'],
            queryFn: (meta) => apiInstance<PaginatedData<Todo[]>>(`/todos?_per_page=10&_page=${meta.pageParam}`, {signal: meta.signal}),
            select: result => result.pages.flatMap(page => page.data)
        })
    },


    todoListQueryOptions: (page: string) => {
        return queryOptions({
            queryKey: ['todo', 'list', page],
            queryFn: (meta) => apiInstance<Todo[]>(`/todos?_per_page=10&page=${page}`, {signal: meta.signal}),

        })
    }


}
