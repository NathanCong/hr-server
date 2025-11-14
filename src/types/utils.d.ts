interface DatabaseTableColumn {
  columnName: string; // 字段名
  columnType: string; // 字段类型
  isPrimaryKey?: boolean; // 是否主键
  isUnique?: boolean; // 是否唯一
  isNotNull?: boolean; // 是否非空
  defaultValue?: string; // 默认值
}
