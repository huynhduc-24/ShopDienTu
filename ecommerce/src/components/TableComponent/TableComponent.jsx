import { Table } from "antd";
import React, { useMemo, useState } from "react";
import { Excel } from "antd-table-saveas-excel";

const TableComponent = (props) => {
  const {
    selectionType = "checkbox",
    data: dataSource = [],
    isLoading = false,
    columns = [],
    handleDeleteMany
  } = props;

const [rowSelectedKey, setRowSelectedKey] = useState([])
const newColumnExport = useMemo(() => {
  const arr = columns?.filter((col) => col.dataIndex !== 'action')
  return arr
},[columns])

const rowSelection = {
  onChange: (selectedRowKeys, selectedRows) => {
    setRowSelectedKey(selectedRowKeys)
  },
  };

  const handleDeleteAll = () => {
    handleDeleteMany(rowSelectedKey)
  }

  const exportExcel = () => {
    const excel = new Excel();
    excel
      .addSheet("test")
      .addColumns(newColumnExport)
      .addDataSource(dataSource, {
        str2Percent: true
      })
      .saveAs("Excel.xlsx");
  };

  return (
    <isLoading isLoading={isLoading}>
    {rowSelectedKey.length > 0 && (
      <div style={{
        background: '#1d1ddd', 
        color: '#fff', 
        fontWeight: 'bold', 
        padding: '10px', 
        cursor: 'pointer'}} onClick={handleDeleteAll}>
        Xóa tất cả
      </div>
    )}
      <button onClick={exportExcel}>Export excel</button>
      <Table
        rowSelection={{ type: selectionType, ...rowSelection }}
        columns={columns}
        dataSource={dataSource}
        {...props}
      />
    </isLoading>
  );
};

export default TableComponent;
