# 그룹 내 모든 열린 문서 검색 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 그룹 내 모든 열린 문서 검색을 토글합니다.

## 설명

찾기 도구 모음의 그룹 내 모든 열린 문서 검색 버튼을 켜거나 끕니다. 이 경우 **찾기** 명령을 사용하면 현재 창에 열려 있는 모든 문서를 검색합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **그룹 내 모든 열린 문서 검색**
- 도구 모음: ![그룹 내 모든 열린 문서 검색](../../images/find_open_doc.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_OPEN_DOC (4572)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4572);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4572
```
