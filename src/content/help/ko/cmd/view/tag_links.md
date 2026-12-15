# 태그 링크 명령

## 요약

태그에 대한 하이퍼링크를 표시합니다.

## 설명

태그에 대한 하이퍼링크를 표시합니다. **파일 내 찾기**를 실행하여 결과 파일을 저장한 후 나중에 그 파일을 다시 열면 파일의 하이퍼링크가 사라집니다. 이 명령을 사용하면 하이퍼링크를 다시 켤 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **태그 링크**
- [모든 명령](../tools/all_commands): **보기** \> **태그 링크**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TAG_LINKS (23241)
```

## 매크로

### \[JavaScript\]

```javascript
document.HighlightTag = !document.HighlightTag;
```

### \[VBScript\]

```vbscript
document.HighlightTag = Not document.HighlightTag
```
