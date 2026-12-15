# 반각/전각 변환 명령

## 요약

선택 영역을 반각 문자와 전각 문자 사이에서 변환합니다.

## 설명

이 명령은 반각 문자를 전각 문자로 변환하거나 전각 문자를 반각 문자로 변환합니다. 이 명령을 실행하면 [**반각/전각 변환** 대화 상자](../../dlg/convert/index)가 표시되며, 여기에서 문자의 종류와 선택 영역을 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **반각/전각 변환**
- [모든 명령](../tools/all_commands): **변환** \> **반각/전각 변환**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+T
- 기본 바로 가기 키 (Mac): ⌘T

## 플러그인 명령 ID

```
EEID_CONVERT (4148)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4148);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4148
```
