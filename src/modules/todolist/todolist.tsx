import {UseTodolist} from "./use-todolist.tsx";

export const Todolist = () => {

    const {todoItems, cursor, error, isLoading} = UseTodolist()

    if (isLoading) {
        return <div>Loading ...</div>
    }

    if (error) {
        return <div>{JSON.stringify(error)}</div>
    }

    return (
        <div>


            <ul className={'mb-10'}>
                {todoItems?.map(todo => {
                    return (
                        <li key={todo.id}>
                            {todo.label}
                        </li>
                    )
                })}
            </ul>

            {cursor}


        </div>
    );
};





