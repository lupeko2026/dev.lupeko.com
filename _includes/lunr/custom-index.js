// lunr 기본 처리기(trimmer)는 영문 밖의 글자를 기호로 보고 지워서 한글 검색이 되지 않는다.
// 앞뒤 문장부호만 떼는 처리기로 바꾼다. 테마가 이 파일을 문서마다 실행하므로 처음 한 번만 바꾼다.
if (!this.koreanReady) {
  this.koreanReady = true;
  const trimKo = (t) => t.update((s) => s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''));
  lunr.Pipeline.registerFunction(trimKo, 'trimKo');
  this.pipeline.before(lunr.trimmer, trimKo);
  this.pipeline.remove(lunr.trimmer);
}
