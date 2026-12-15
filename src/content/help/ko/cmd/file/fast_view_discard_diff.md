# 차이 버리기 명령

## 요약

빠른 보기 모드의 편집 내용을 버리고 차이 파일을 삭제합니다.

## 설명

이 명령은 빠른 보기 모드에서 문서에 편집 내용이 있거나 현재 파일의 차이 파일이 있을 때 사용할 수 있습니다. 확인하면 EmEditor는 차이 파일에 저장된 편집 내용을 포함하여 문서의 편집 내용을 버리고 차이 파일을 삭제합니다. 원본 파일은 변경되지 않습니다.

열려 있지 않은 파일의 차이 파일을 삭제하려면 **사용자 지정** 대화 상자의 [**빠른 보기** 페이지](../../dlg/customize/fast_view/index)를 사용하십시오. 자세한 내용은 [빠른 보기 모드에서 매우 큰 파일을 열고 편집하려면](../../howto/file/file_fast_view)을 참조하십시오.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **차이** \> **차이 버리기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FAST_VIEW_DISCARD_DIFF (23293)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23293);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23293
```
