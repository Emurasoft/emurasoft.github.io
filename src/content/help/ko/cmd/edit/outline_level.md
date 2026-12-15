# 레벨 2 - 16 명령

## 요약

윤곽이 표시되어 있을 때 문서 전체를 지정한 레벨(2 - 16)까지 축소하거나 확장합니다.

## 설명

윤곽이 표시되어 있을 때 문서 전체를 지정한 레벨(2 - 16)까지 축소하거나 확장합니다. 윤곽 가이드가 표시되어 있어야 합니다([**윤곽 가이드** 명령](../view/outline_guide) 참조).

## 실행하는 방법

- 기본 메뉴: **편집** \> **윤곽** \> **레벨 2 - 5**
- [모든 명령](../tools/all_commands): **편집** \> **윤곽** \> **레벨** \> **레벨 2 - 16**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_OUTLINE_LEVEL_2 (8832) - EEID_OUTLINE_LEVEL_16 (8846)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8832);
\-
editor.ExecuteCommandByID(8846);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8832
\-
editor.ExecuteCommandByID 8846
```
