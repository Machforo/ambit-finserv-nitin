import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  useColorModeValue,
  Flex,
  Text,
  Input,
  Select,
  IconButton,
  Box,
} from "@chakra-ui/react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Search2Icon,
} from "@chakra-ui/icons";

const MyTable = ({
  columns,
  data,
  filterColumns,
  showDate = true,
  entryText = "Total no. of entries : ",
  showPagination = true,
  showEntryText = true
}) => {
  const textColor = useColorModeValue("secondaryGray.900", "white");

  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [pageLimit, setPageLimit] = useState(50);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const nextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages - 1));
  };

  const prevPage = () =>
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));

  const handleFilterChange = useCallback((column, event) => {
    const { value } = event.target;
    setFilterValues((prevFilterValues) => ({
      ...prevFilterValues,
      [column.accessor]: value === "" ? undefined : value,
    }));
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery, pageLimit, fromDate, toDate]);

  const filteredData = useMemo(() => {
    if (!data) return [];

    return data
      .filter((row) =>
        Object.entries(row).some(([key, value]) => {
          if (typeof value === "string") {
            return value.toLowerCase().includes(searchQuery.toLowerCase());
          } else if (typeof value === "number") {
            return value.toString().includes(searchQuery);
          }
          return false;
        })
      )
      .filter((row) =>
        Object.entries(filterValues).every(([key, value]) => {
          if (value === undefined) return true;
          const rowValue = row[key];
          return rowValue === (isNaN(value) ? value : Number(value));
        })
      )
      .filter((row) => {
        if (fromDate && toDate) {
          const createdAt = new Date(row.updatedAt);
          const toDateWithTime = new Date(toDate);
          toDateWithTime.setHours(23, 59, 59, 999);
          return createdAt >= new Date(fromDate) && createdAt <= toDateWithTime;
        }
        return true;
      });
  }, [data, searchQuery, filterValues, fromDate, toDate]);

  const getDistinctValues = (accessor) => [
    ...new Set(data.map((row) => row[accessor])),
  ];

  const shouldHaveSelectFilter = (column) =>
    filterColumns &&
    filterColumns.includes(column.accessor) &&
    getDistinctValues(column.accessor).length >= 2;

  const handlePageLimitChange = useCallback(
    (event) => {
      const newPageLimit = parseInt(event.target.value);
      setPageLimit(newPageLimit);
      setCurrentPage((prevPage) =>
        Math.min(prevPage, Math.ceil(filteredData.length / newPageLimit) - 1)
      );
    },
    [filteredData.length]
  );

  const totalPages = Math.ceil(filteredData.length / pageLimit);

  return (
    <Box>
{showEntryText &&      <Text className="ml-4">
        {entryText} {filteredData.length}
      </Text>
}      <Flex justify="flex-end" align="center" mb="1rem">
        <Input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          w={{ base: "90%", md: "350px" }}
          mr="1rem"
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          borderRadius="md"
          px="3"
          py="2"
          aria-label="Search input"
          _focus={{
            outline: "none",
            borderColor: "blue.300",
            boxShadow: "outline",
          }}
          _placeholder={{ color: "gray.400" }}
          _hover={{ borderColor: "gray.300" }}
        />
        <Flex position="absolute" right="16" color="gray.400">
          <Search2Icon />
        </Flex>
        {showDate && (
          <div>
            <Input
              type="date"
              placeholder="From Date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              w={{ base: "90%", md: "200px" }}
              mr="1rem"
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="md"
              px="3"
              py="2"
              aria-label="From Date input"
              _focus={{
                outline: "none",
                borderColor: "blue.300",
                boxShadow: "outline",
              }}
              _hover={{ borderColor: "gray.300" }}
            />
            <Input
              type="date"
              placeholder="To Date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              w={{ base: "90%", md: "200px" }}
              mr="1rem"
              bg="white"
              border="1px solid"
              borderColor="gray.200"
              borderRadius="md"
              px="3"
              py="2"
              aria-label="To Date input"
              _focus={{
                outline: "none",
                borderColor: "blue.300",
                boxShadow: "outline",
              }}
              _hover={{ borderColor: "gray.300" }}
            />
          </div>
        )}
      </Flex>
      <Box overflowX="auto">
        <Table
          variant="simple"
          color="gray.500"
          mb="24px"
          w="max-content"
          minW="100%"
        >
          <Thead>
            <Tr>
              {columns.map((column, index) => (
                <Th
                  key={index}
                  width="auto"
                  style={{
                    resize: "horizontal",
                    overflow: "auto",
                    borderBottom: "1px solid lightgrey",
                  }}
                  fontSize="sm" // reduce font size of heading
                >
                  <Flex
                    justify="space-between"
                    align="center"
                    fontSize={{ sm: "10px", lg: "12px" }}
                    color="gray.400"
                  >
                    {column.Header}
                  </Flex>
                  {shouldHaveSelectFilter(column) && (
                    <Select
                      mt="1"
                      size="sm"
                      onChange={(event) => handleFilterChange(column, event)}
                      aria-label={`Filter by ${column.Header}`}
                    >
                      <option value="">All</option>
                      {getDistinctValues(column.accessor).map(
                        (value, index) => (
                          <option key={index} value={value}>
                            {typeof value === "string" ? value : Number(value)}
                          </option>
                        )
                      )}
                    </Select>
                  )}
                </Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {filteredData
              .slice(currentPage * pageLimit, (currentPage + 1) * pageLimit)
              .map((row, rowIndex) => (
                <Tr
                  key={rowIndex}
                  style={{ borderBottom: "1px solid #a0aec0", fontSize: 13 }}
                >
                  {columns.map((column, columnIndex) => (
                    <Td
                      key={columnIndex}
                      style={{
                        borderBottom: "1px solid #a0aec0",
                        fontSize: 13,
                      }}
                      maxW="100px"
                    >
                      {column.render ? (
                        column.render(row)
                      ) : (
                        <Text
                          color={"#000000"}
                          fontSize={"13px"}
                          fontWeight="500"
                        >
                          {row[column.accessor]}
                        </Text>
                      )}
                    </Td>
                  ))}
                </Tr>
              ))}
          </Tbody>
        </Table>
      </Box>

      {showPagination && (
        <Flex justify="flex-end" align="center">
          <Flex>
            <IconButton
              icon={<ChevronLeftIcon />}
              onClick={prevPage}
              disabled={currentPage === 0}
              variant="outline"
              colorScheme="blue"
              aria-label="Previous page"
            />
            <Text ml="3" mr="3" mt="1.5">
              {currentPage + 1} of {totalPages}
            </Text>
            <IconButton
              icon={<ChevronRightIcon />}
              onClick={nextPage}
              disabled={currentPage + 1 >= totalPages}
              variant="outline"
              colorScheme="blue"
              aria-label="Next page"
            />
            <Select
              value={pageLimit}
              onChange={handlePageLimitChange}
              w="80px"
              ml="1.5rem"
              mr="1rem"
              aria-label="Rows per page"
            >
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={500}>500</option>
            </Select>
          </Flex>
        </Flex>
      )}
    </Box>
  );
};

export default MyTable;
