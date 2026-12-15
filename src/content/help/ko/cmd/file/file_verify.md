# 확인 명령

## 요약

현재 문서가 원본 파일과 동일한지 확인합니다.

## 설명

이 명령은 **[파일 검증 결과](../../dlg/file_verify_result/index)** 대화 상자를 표시하며, 여기에서 파일 검증 결과를 확인할 수 있습니다.

이 명령은 문서가 파일에 저장되어 있고 수정되지 않았을 때만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **검증**
- [모든 명령](../tools/all_commands): **파일** \> **검증**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_VERIFY (23279)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23279);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23279
```
