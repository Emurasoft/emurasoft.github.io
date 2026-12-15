# 문자 코드 값 명령

## 요약

유니코드 문자 값을 표시합니다.

## 설명

이 명령은 커서 위치에 있는 문자의 유니코드 값, 인코딩 값, 유니코드 이름을 보여 주는 [**문자 코드 값** 대화 상자](../../dlg/character_code_value_dialog/index)를 표시합니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **문자 코드 값**
- [모든 명령](../tools/all_commands): **보기** \> **문자 코드 값**
- 도구 모음: ![문자 코드 값](../../images/watch_char_code.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+I
- 기본 바로 가기 키 (Mac): ⌘I

## 플러그인 명령 ID

```
EEID_WATCH_CHAR_CODE (4213)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4213);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4213
```
