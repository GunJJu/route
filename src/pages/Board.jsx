import React from 'react'

const Board = () => {
    const dummy = [
        { id: 1, title: "React Router 시작하기" },
        { id: 2, title: "URL 파라미터 이해하기" },
        { id: 3, title: "NavLink와 활성 스타일" },
    ];

    return (
        <Section>
            <h1> 게시글 </h1>
            <ul>
                {dummy.map(data => (
                    <li key={data.id}>
                        <Link to={`/board/${data.id}`}>
                            {data.id} - {data.title}
                        </Link>
                    </li>
                ))}

            </ul>
        </Section>

    )
}

export default Board