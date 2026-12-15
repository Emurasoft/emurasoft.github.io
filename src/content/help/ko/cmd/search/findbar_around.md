# 처음/끝에서 계속 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 처음/끝에서 계속 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 처음/끝에서 계속 버튼을 켜거나 끕니다. 이 명령을 켜면 **다음 찾기** 또는 **이전 찾기** 명령으로 검색하다가 문서의 끝이나 처음에 도달했을 때 EmEditor가 문서의 처음이나 끝으로 이동하여 검색을 계속합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **처음/끝에서 계속**
- 도구 모음: ![처음/끝에서 계속](../../images/find_around.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_AROUND (4577)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4577);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4577
```
