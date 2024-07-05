import React, { useState, useEffect } from "react";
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

const MyTable = ({ columns, data, filterColumns }) => {
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.100");
  const textColor = useColorModeValue("secondaryGray.900", "white");

  // State for column widths
  const [columnWidths, setColumnWidths] = useState(
    Object.fromEntries(columns.map((_, index) => [index, 150]))
  );

  // State for pagination
  const [currentPage, setCurrentPage] = useState(0);

  // State for search query
  const [searchQuery, setSearchQuery] = useState("");

  // State for sorting
  const [sorting, setSorting] = useState({
    column: null,
    direction: "asc",
  });

  // State for filter values
  const [filterValues, setFilterValues] = useState({});

  // State for page limit
  const [pageLimit, setPageLimit] = useState(5);

  // Function to handle pagination
  const nextPage = () => setCurrentPage((prevPage) => prevPage + 1);
  const prevPage = () => setCurrentPage((prevPage) => prevPage - 1);

  // Function to handle sorting
  const handleSort = (column) => {
    if (sorting.column === column) {
      setSorting((prevSorting) => ({
        ...prevSorting,
        direction: prevSorting.direction === "asc" ? "desc" : "asc",
      }));
    } else {
      setSorting({ column, direction: "asc" });
    }
  };

  // Function to handle filtering
  const handleFilterChange = (column, event) => {
    const { value } = event.target;
    setFilterValues((prevFilterValues) => ({
      ...prevFilterValues,
      [column.accessor]: value === "" ? undefined : value, // Clear filter value if empty string
    }));
  };

  // Reset current page when search query changes
  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery]);

  // Reset current page and update page limit when page limit changes
  useEffect(() => {
    setCurrentPage(0);
  }, [pageLimit]);

  const filteredAndSortedData = data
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
      Object.entries(filterValues).every(
        ([key, value]) => !value || row[key] === value
      )
    )
    .sort((a, b) => {
      if (!sorting.column) return 0;
      const accessor = sorting.column.accessor;
      const valueA = a[accessor];
      const valueB = b[accessor];
      if (valueA < valueB) return sorting.direction === "asc" ? -1 : 1;
      if (valueA > valueB) return sorting.direction === "asc" ? 1 : -1;
      return 0;
    });

  // Get distinct values for a column
  const getDistinctValues = (accessor) => [
    ...new Set(data.map((row) => row[accessor])),
  ];

  // Check if a column should have a select input filter
  const shouldHaveSelectFilter = (column) =>
    filterColumns && // Check if filterColumns is defined
    filterColumns.includes(column.accessor) && // Check if column accessor is included in filterColumns
    getDistinctValues(column.accessor).length >= 2;

  // Function to handle page limit change
  const handlePageLimitChange = (event) => {
    const newPageLimit = parseInt(event.target.value);
    setPageLimit(newPageLimit);
  };

  return (
    <Box>
      <Flex justify="flex-end" align="center" mb="1rem">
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
          _focus={{
            outline: "none",
            borderColor: "blue.300",
            boxShadow: "outline",
          }}
          _placeholder={{ color: "gray.400" }}
          _hover={{ borderColor: "gray.300" }}
        />
        <Flex position="absolute" right="12" color="gray.400">
          <Search2Icon />
        </Flex>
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
                  borderColor={borderColor}
                  onClick={() => handleSort(column)}
                  cursor="pointer"
                  width="auto"
                  style={{ resize: "horizontal", overflow: "auto" }}
                >
                  <Flex
                    justify="space-between"
                    align="center"
                    fontSize={{ sm: "10px", lg: "12px" }}
                    color="gray.400"
                  >
                    {column.Header}
                    {sorting.column === column && (
                      <Text fontSize="10px">
                        {sorting.direction === "asc" ? "▲" : "▼"}
                      </Text>
                    )}
                  </Flex>
                  {shouldHaveSelectFilter(column) && (
                    <Select
                      mt="1"
                      size="sm"
                      onChange={(event) => handleFilterChange(column, event)}
                    >
                      <option value="">All</option>
                      {getDistinctValues(column.accessor).map(
                        (value, index) => (
                          <option key={index} value={value}>
                            {value}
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
            {filteredAndSortedData
              .slice(currentPage * pageLimit, (currentPage + 1) * pageLimit)
              .map((row, rowIndex) => (
                <Tr key={rowIndex}>
                  {columns.map((column, columnIndex) => (
                    <Td key={columnIndex} maxW="300px">
                      {column.render ? (
                        column.render(row)
                      ) : (
                        <Text color={textColor} fontSize="sm" fontWeight="700">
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

      <Flex justify="flex-end" align="center">
        <Flex>
          <IconButton
            icon={<ChevronLeftIcon />}
            onClick={prevPage}
            disabled={currentPage === 0}
            variant="outline"
            colorScheme="blue"
          />
          <Text ml="3" mr="3" mt="1.5">
            {currentPage + 1}
          </Text>
          <IconButton
            icon={<ChevronRightIcon />}
            onClick={nextPage}
            disabled={
              (currentPage + 1) * pageLimit >= filteredAndSortedData.length
            }
            variant="outline"
            colorScheme="blue"
          />
          <Select
            value={pageLimit}
            onChange={handlePageLimitChange}
            w="80px"
            ml="1.5rem"
            mr="1rem"
          >
            <option value={5}>5</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </Select>
        </Flex>
      </Flex>
    </Box>
  );
};

export default MyTable;
