import {useInfiniteQuery} from "@tanstack/react-query";
import {todolistApi} from "./todolist-api.ts";
import {useRef} from "react";

export const UseTodolist = () => {

    const {
        data: todoItems,
        error,
        isLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = useInfiniteQuery({
        ...todolistApi.todolistInfinityQueryOptions(),
    })


    const cursorRef = useIntersecting(() => {
        fetchNextPage()
    })


    const cursor = (
        <div ref={cursorRef}>
            {!hasNextPage && <p>Данных больше нет</p>}
            {isFetchingNextPage && <p>Загрузка дынных ....</p>}
        </div>
    )

    return {
        todoItems, cursor, error, isLoading
    }
};


const useIntersecting = (callback: () => void) => {


    const elRef = useRef(() => {
    })

    return (el: HTMLDivElement | null) => {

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


    }


}