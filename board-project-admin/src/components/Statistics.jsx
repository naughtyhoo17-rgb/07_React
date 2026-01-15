import axios from "axios";
import React, { useEffect, useState }  from "react";
import { axiosApi } from "../api/axiosAPI";

export default function Statistics() {

  const [readCountData, setReadCountData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [likeCountData, setlikeCountData] = useState(null);
  const [commentCountData, setCommentCountData] = useState(null);

  // 가장 조회 수 많은 게시글
  const getMaxReadCount = async() => {
    try {
      
      const resp = await axiosApi.get("/admin/maxReadCount");

      if(resp.status === 200) {
        // 상태에 세팅
        setReadCountData(resp.data);
      }

    } catch (error) {
      console.error("최다 조회 수 게시글 조회 중 예외 발생 : ", error);
    }
  }
 
  // 가장 좋아요 많은 게시글
  const getMaxLikeCount = () => {

  }
 
  // 가장 댓글이 많은 게시글
  const getMaxCommentCount = () => {

  }

  // 컴퍼넌트가 처음 마운트될 때 1번 실행
  useEffect(() => {

    getMaxReadCount();
    //getMaxLikeCount();
    //getMaxCommentCount();

  }, []); // 의존성 배열이 비어있기 때문에 1번만 실행 됨

  // readCountData, likeCountData, commentCountData 상태에 변화가 감지될 때
  // => isLoading 상태값을 false로 변경하기
  useEffect(() => {

    if(readCountData != null && likeCountData != null && commentCountData != null) {
      setIsLoading(false);
    }
  }, [readCountData, likeCountData, commentCountData]);

  if(isLoading) {

    return <h1>Loading...</h1>;
  } else {
    
    return (
      <div>
        <section className="statistics-section">
          <h2>가장 조회수 많은 게시글</h2>
          <p>게시판 종류 : {readCountData.boardName}</p>
          <p>게시글 번호/제목 : No.{readCountData.boardNo} / {readCountData.boardTitle}</p>
          <p>게시글 조회 수 : {readCountData.readCount}</p>
          <p>작성자 닉네임 : {readCountData.memberNickname}</p>
        </section>
  
        <section className="statistics-section">
          <h2>가장 좋아요 많은 게시글</h2>
        </section>
  
        <section className="statistics-section">
          <h2>가장 댓글 많은 게시글</h2>
        </section>
      </div>
    );
  }

}
