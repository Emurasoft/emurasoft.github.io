# 링크 복사 명령

## 요약

하이퍼링크를 복사한 후 클립보드에 붙여넣기 합니다.

## 설명

커서 위치의 하이퍼링크 문자열을 복사하여 클립보드에 붙여넣습니다. 이 명령을 실행한 후 커서를 다른 위치로 옮기고 [**붙여넣기** 명령](edit_paste)을 실행하여 복사한 내용을 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **링크 복사**
- [모든 명령](../tools/all_commands): **편집** \> **복사** \> **링크 복사**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_COPY_LINK (4140)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.CopyLink();
```

### \[VBScript\]

```vbscript
document.selection.CopyLink
```
