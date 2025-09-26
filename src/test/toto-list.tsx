import {useInfiniteQuery} from "@tanstack/react-query";
import {todolistApi} from "../modules/todolist/todolist-api.ts";
import {useCallback, useMemo, useRef} from "react";

export const TotoList = () => {


    const {data: todoData, isPending, fetchNextPage, isFetchingNextPage, hasNextPage} = useInfiniteQuery({
        queryKey: ['todo', 'list'],
        queryFn: (meta) => todolistApi.getTodolist({page: meta.pageParam}, meta),
        getNextPageParam: (result) => result.next,
        initialPageParam: 1,
        select: result => result.pages.map(page => page.data).flat()
    })


    const cursorRef = useIntersection(() => {
        fetchNextPage()
    })
    if (isPending) {
        return (
            <div>Loading ...</div>
        )
    }


    return (
        <div>

            <ul>
                {todoData?.map(todo => {
                    return (
                        <li key={todo.id}>{todo.label}</li>
                    )
                })}
            </ul>

            <div ref={cursorRef}>
                {isFetchingNextPage && <div>Loading ...</div>}
                {!hasNextPage && <div>Данных нету</div>}
            </div>


        </div>
    );
};


const useIntersection = (callback: () => void) => {


    const elRef = useRef(() => {
    })

    return useCallback((el: HTMLDivElement | null) => {

        const observer = new IntersectionObserver((entries) => {


            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    callback()
                }

            })

        })


        if (el) {
            observer.observe(el)
            elRef.current = () => observer.disconnect()
        } else {
            elRef.current()
        }


    }, [])

}